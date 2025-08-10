/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { User } from '../user/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { RoleService } from '../role/role.service';
import { AlsService } from '../als/als.service';
import { UserRoleService } from '../user-roles/user-roles.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcrypt';
import { EventTypes } from '../../common/Events/event.type';
import { ResendVerificationDto } from './dto/resend-verification.dto';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

const PASSWORD_RESET_TIMEOUT = 3600000; // 1 hour
// const MAX_RESET_ATTEMPTS = 3; // Maximum number of reset attempts within timeout
// const RESET_ATTEMPT_WINDOW = 3600000; // 1 hour window for reset attempts

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private eventEmitter: EventEmitter2,
    private roleService: RoleService,
    private alsService: AlsService,
    private configService: ConfigService,
    private userRoleService: UserRoleService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.alsService.currentUser;
    const isInitialize = await this.userModel.countDocuments();

    let token: string | null = null;
    let hashedToken: string | null = null;
    // Only generate token for non-admin users
    if (createUserDto.type !== 'Admin' && isInitialize > 0) {
      token = randomBytes(32).toString('hex');
      const saltRound = Number(process.env.SALT_ROUND) || 10;
      const salt = await bcrypt.genSalt(saltRound);
      hashedToken = await bcrypt.hash(token, salt);
    }

    const newUserData = {
      name: `${createUserDto.firstName} ${createUserDto.lastName}`,
      phone: parseInt(createUserDto.phone),
      email: createUserDto.email,
      password: createUserDto.password,
      type: createUserDto.type,
      verificationToken: hashedToken,
    };

    if (isInitialize > 0) {
      const existingUser = await this.userModel.findOne({
        email: createUserDto.email,
      });
      if (existingUser) {
        throw new BadRequestException('User already exists');
      }
      if (createUserDto.type === 'Admin') {
        if (!user || user.type !== 'admin') {
          throw new UnauthorizedException(
            'You are not authorized to create an Admin',
          );
        }
      }
    } else {
      newUserData.type = 'admin';
      this.eventEmitter.emit(EventTypes.INITIALIZE);
    }

    const newUser = await this.userModel.create(newUserData);
    const savedUser = await newUser.save();

    // Only send verification email for non-admin users
    if (token) {
      this.eventEmitter.emit(EventTypes.USER_EMAIL_VERIFICATION_REQUESTED, {
        email: createUserDto.email,
        name: `${createUserDto.firstName} ${createUserDto.lastName}`,
        token,
      });
    }

    // Find role based on user type and create user-role mapping
    const role = await this.roleService.findByRoleName(savedUser.type);
    console.log(role);
    if (!role) {
      throw new NotFoundException('Role not found');
    }

    if (role) {
      await this.userRoleService.create({
        userId: savedUser.id,
        roleId: role.id,
        order: 1,
      });
    }

    return savedUser;
  }

  async verifyUser(token: string) {
    const users = await this.userModel.find({
      isVerified: false,
      verificationToken: { $ne: null },
    });

    console.log(users);
    let matchedUser: User | null = null;

    // Compare verification token with each user's hashed token
    for (const user of users) {
      if (user.verificationToken) {
        console.log(user.verificationToken);
        const isMatch = await bcrypt.compare(token, user.verificationToken);
        if (isMatch) {
          matchedUser = user;
          break;
        }
      }
    }
    console.log(matchedUser);
    if (!matchedUser) {
      throw new BadRequestException('Invalid or expired verification token');
    }

    matchedUser.verificationToken = undefined;
    matchedUser.isVerified = true;
    const savedUser = await matchedUser.save();

    this.eventEmitter.emit(EventTypes.USER_EMAIL_VERIFIED, {
      email: savedUser.email,
      name: savedUser.name,
    });

    return { message: 'User verified successfully' };
  }

  // async findAll(query: any, page = 1, limit = 10) {
  //   const filter: any = {};

  //   if (query.type) {
  //     filter.type = query.type;
  //   }
  //   if (query.id) {
  //     filter._id = query.id;
  //   }

  //   const sortOrder = query.sort === 'ASC' ? 1 : -1;

  //   const results = await this.userModel
  //     .find(filter)
  //     .sort({ createdAt: sortOrder })
  //     .skip((page - 1) * limit)
  //     .limit(limit);

  //   const total = await this.userModel.countDocuments(filter);

  //   return {
  //     count: results.length,
  //     page,
  //     totalCount: total,
  //     totalPages: Math.ceil(total / limit),
  //     results,
  //   };
  // }

  async findOne() {
    const user = this.alsService.currentUser;
    if (!user) {
      throw new UnauthorizedException('You are not Logged in');
    }
    const result = await this.findById(user._id); // Use _id for Mongoose

    if (!result) {
      throw new BadRequestException('You are not Logged in');
    }
    return result;
  }

  async findById(id: string) {
    return await this.userModel.findById(id);
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({
      email,
    });
  }

  async update(id: string, updateUserDto: UpdateUserProfileDto) {
    // Change to string
    const user = this.alsService.currentUser;
    if (!user) {
      throw new UnauthorizedException('You are not logged in');
    }
    if (user._id !== id && user.type !== 'admin') {
      throw new UnauthorizedException(
        'You are not authorized to update this user',
      );
    }

    const existUser = await this.findById(id);
    if (!existUser) {
      throw new NotFoundException('User not found');
    }

    // Only update allowed fields
    if (updateUserDto.name) existUser.name = updateUserDto.name;
    if (updateUserDto.phone) existUser.phone = updateUserDto.phone;

    const updatedUser = await existUser.save();
    return updatedUser;
  }

  async resendVerification(resendVerificationDto: ResendVerificationDto) {
    const user = await this.findByEmail(resendVerificationDto.email);

    if (!user) {
      throw new NotFoundException('No user found with this email address');
    }

    if (user.isVerified) {
      throw new BadRequestException('User is already verified');
    }

    if (user.type === 'admin') {
      throw new BadRequestException('Admin users do not require verification');
    }

    // Generate new verification token
    const token = randomBytes(32).toString('hex');
    const saltRound = Number(process.env.SALT_ROUND) || 10;
    const salt = await bcrypt.genSalt(saltRound);
    const hashedToken = await bcrypt.hash(token, salt);

    // Update user with new token
    user.verificationToken = hashedToken;
    await user.save();

    // Send new verification email
    this.eventEmitter.emit(EventTypes.USER_EMAIL_VERIFICATION_REQUESTED, {
      email: user.email,
      name: user.name,
      token,
    });

    return { message: 'Verification email resent successfully' };
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.findByEmail(forgotPasswordDto.email);
    if (!user) {
      throw new NotFoundException('No user found with this email address');
    }

    // Generate reset token
    const resetToken = randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + PASSWORD_RESET_TIMEOUT);

    const saltRound = Number(process.env.SALT_ROUND) || 10;
    const salt = await bcrypt.genSalt(saltRound);

    user.resetPasswordToken = await bcrypt.hash(resetToken, salt);
    user.resetPasswordExpiry = resetTokenExpiry;
    await user.save();

    try {
      this.eventEmitter.emit(EventTypes.USER_FORGOT_PASSWORD, {
        name: user.name,
        email: user.email,
        resetToken,
      });
    } catch (error: any) {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpiry = undefined;
      await user.save();
      throw new BadRequestException(
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        `Error sending password reset email: ${error.message}`,
      );
    }
    return { message: 'Password reset email sent successfully' };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const users = await this.userModel.find({
      resetPasswordExpiry: { $gte: new Date() },
    });
    let matchedUser: User | null = null;

    // Compare reset token with each user's hashed token
    for (const user of users) {
      if (user.resetPasswordToken) {
        const isMatch = await bcrypt.compare(
          resetPasswordDto.token,
          user.resetPasswordToken,
        );
        if (isMatch) {
          matchedUser = user;
          break;
        }
      }
    }

    if (!matchedUser) {
      throw new BadRequestException('Invalid or expired reset token');
    }
    console.log(matchedUser);

    // Hash new password and then save it
    const saltRound = Number(process.env.SALT_ROUND) || 10;
    const salt = await bcrypt.genSalt(saltRound);
    matchedUser.password = await bcrypt.hash(resetPasswordDto.password, salt);

    matchedUser.resetPasswordToken = undefined;
    matchedUser.resetPasswordExpiry = undefined;
    await matchedUser.save();

    return { message: 'Password reset successful' };
  }

  async remove(id: string) {
    // Change to string
    const user = this.alsService.currentUser;
    if (user._id !== id && user.type !== 'admin') {
      throw new Error('You are not authorized to delete this user');
    }
    const existUser = await this.findById(id);
    if (!existUser) {
      throw new Error('User not found');
    }
    await this.userModel.deleteOne({ _id: id });
    return { message: 'User deleted successfully' };
  }

  // @OnEvent(EventTypes.USER_FORGOT_PASSWORD)
  // handleUserForgotPasswordEvent(data: any) {
  //   const resetUrlLocal = `http://localhost:4321/reset-password?token=${data.resetToken}`;
  //   const resetUrl = `https://dev.friendscampus.com/reset-password?token=${data.resetToken}`;
  //   const mailData: SendMailDto = {
  //     to: data.email,
  //     subject: 'Password Reset Request',
  //     templateId: EmailTemplateId.PASSWORD_RESET,
  //     data: {
  //       name: data.name,
  //       resetUrl: resetUrl,
  //       resetUrlLocal: resetUrlLocal,
  //     },
  //   };

  // this.eventEmitter.emit(EventTypes.SEND_MAIL, mailData);
}

// @OnEvent(EventTypes.USER_EMAIL_VERIFICATION_REQUESTED)
// handleUserCreatedEvent(data: any) {
//   const verificationUrlLocal = `http://localhost:4321/verification?token=${data.token}`;
//   const verificationUrl = `https://dev.friendscampus.com/verification?token=${data.token}`;
//   const mailData: SendMailDto = {
//     to: data.email,
//     subject: 'Verification For Your Account',
//     templateId: EmailTemplateId.USER_VERIFICATION,
//     data: {
//       name: data.name,
//       verificationUrl: verificationUrl,
//     },
//   };
//   const mailData2: SendMailDto = {
//     to: data.email,
//     subject: 'Verification For Your Account',
//     templateId: EmailTemplateId.USER_VERIFICATION,
//     data: {
//       name: data.name,
//       verificationUrl: verificationUrlLocal,
//     },
//   };

// this.eventEmitter.emit(EventTypes.SEND_MAIL, mailData);
// this.eventEmitter.emit(EventTypes.SEND_MAIL, mailData2);
// }

// @OnEvent(EventTypes.USER_EMAIL_VERIFIED)
// handleUserVerifiedEvent(data: any) {
//   const mailData: SendMailDto = {
//     to: data.email,
//     subject: 'Email Verification Successful',
//     templateId: EmailTemplateId.VERIFICATION_SUCCESS,
//     data: {
//       name: data.name,
//       loginUrl: this.configService.get<string>('frontend.url'),
//     },
//   };

//     // this.eventEmitter.emit(EventTypes.SEND_MAIL, mailData);
//   }
// }
