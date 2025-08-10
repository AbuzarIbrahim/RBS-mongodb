"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const user_schema_1 = require("../user/user.schema");
const event_emitter_1 = require("@nestjs/event-emitter");
const role_service_1 = require("../role/role.service");
const als_service_1 = require("../als/als.service");
const user_roles_service_1 = require("../user-roles/user-roles.service");
const config_1 = require("@nestjs/config");
const crypto_1 = require("crypto");
const bcrypt = require("bcrypt");
const event_type_1 = require("../../common/Events/event.type");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const PASSWORD_RESET_TIMEOUT = 3600000;
let UserService = class UserService {
    userModel;
    eventEmitter;
    roleService;
    alsService;
    configService;
    userRoleService;
    constructor(userModel, eventEmitter, roleService, alsService, configService, userRoleService) {
        this.userModel = userModel;
        this.eventEmitter = eventEmitter;
        this.roleService = roleService;
        this.alsService = alsService;
        this.configService = configService;
        this.userRoleService = userRoleService;
    }
    async create(createUserDto) {
        const user = this.alsService.currentUser;
        const isInitialize = await this.userModel.countDocuments();
        let token = null;
        let hashedToken = null;
        if (createUserDto.type !== 'Admin' && isInitialize > 0) {
            token = (0, crypto_1.randomBytes)(32).toString('hex');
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
                throw new common_1.BadRequestException('User already exists');
            }
            if (createUserDto.type === 'Admin') {
                if (!user || user.type !== 'admin') {
                    throw new common_1.UnauthorizedException('You are not authorized to create an Admin');
                }
            }
        }
        else {
            newUserData.type = 'admin';
            this.eventEmitter.emit(event_type_1.EventTypes.INITIALIZE);
        }
        const newUser = await this.userModel.create(newUserData);
        const savedUser = await newUser.save();
        if (token) {
            this.eventEmitter.emit(event_type_1.EventTypes.USER_EMAIL_VERIFICATION_REQUESTED, {
                email: createUserDto.email,
                name: `${createUserDto.firstName} ${createUserDto.lastName}`,
                token,
            });
        }
        const role = await this.roleService.findByRoleName(savedUser.type);
        console.log(role);
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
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
    async verifyUser(token) {
        const users = await this.userModel.find({
            isVerified: false,
            verificationToken: { $ne: null },
        });
        console.log(users);
        let matchedUser = null;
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
            throw new common_1.BadRequestException('Invalid or expired verification token');
        }
        matchedUser.verificationToken = undefined;
        matchedUser.isVerified = true;
        const savedUser = await matchedUser.save();
        this.eventEmitter.emit(event_type_1.EventTypes.USER_EMAIL_VERIFIED, {
            email: savedUser.email,
            name: savedUser.name,
        });
        return { message: 'User verified successfully' };
    }
    async findOne() {
        const user = this.alsService.currentUser;
        if (!user) {
            throw new common_1.UnauthorizedException('You are not Logged in');
        }
        const result = await this.findById(user._id);
        if (!result) {
            throw new common_1.BadRequestException('You are not Logged in');
        }
        return result;
    }
    async findById(id) {
        return await this.userModel.findById(id);
    }
    async findByEmail(email) {
        return this.userModel.findOne({
            email,
        });
    }
    async update(id, updateUserDto) {
        const user = this.alsService.currentUser;
        if (!user) {
            throw new common_1.UnauthorizedException('You are not logged in');
        }
        if (user._id !== id && user.type !== 'admin') {
            throw new common_1.UnauthorizedException('You are not authorized to update this user');
        }
        const existUser = await this.findById(id);
        if (!existUser) {
            throw new common_1.NotFoundException('User not found');
        }
        if (updateUserDto.name)
            existUser.name = updateUserDto.name;
        if (updateUserDto.phone)
            existUser.phone = updateUserDto.phone;
        const updatedUser = await existUser.save();
        return updatedUser;
    }
    async resendVerification(resendVerificationDto) {
        const user = await this.findByEmail(resendVerificationDto.email);
        if (!user) {
            throw new common_1.NotFoundException('No user found with this email address');
        }
        if (user.isVerified) {
            throw new common_1.BadRequestException('User is already verified');
        }
        if (user.type === 'admin') {
            throw new common_1.BadRequestException('Admin users do not require verification');
        }
        const token = (0, crypto_1.randomBytes)(32).toString('hex');
        const saltRound = Number(process.env.SALT_ROUND) || 10;
        const salt = await bcrypt.genSalt(saltRound);
        const hashedToken = await bcrypt.hash(token, salt);
        user.verificationToken = hashedToken;
        await user.save();
        this.eventEmitter.emit(event_type_1.EventTypes.USER_EMAIL_VERIFICATION_REQUESTED, {
            email: user.email,
            name: user.name,
            token,
        });
        return { message: 'Verification email resent successfully' };
    }
    async forgotPassword(forgotPasswordDto) {
        const user = await this.findByEmail(forgotPasswordDto.email);
        if (!user) {
            throw new common_1.NotFoundException('No user found with this email address');
        }
        const resetToken = (0, crypto_1.randomBytes)(32).toString('hex');
        const resetTokenExpiry = new Date(Date.now() + PASSWORD_RESET_TIMEOUT);
        const saltRound = Number(process.env.SALT_ROUND) || 10;
        const salt = await bcrypt.genSalt(saltRound);
        user.resetPasswordToken = await bcrypt.hash(resetToken, salt);
        user.resetPasswordExpiry = resetTokenExpiry;
        await user.save();
        try {
            this.eventEmitter.emit(event_type_1.EventTypes.USER_FORGOT_PASSWORD, {
                name: user.name,
                email: user.email,
                resetToken,
            });
        }
        catch (error) {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpiry = undefined;
            await user.save();
            throw new common_1.BadRequestException(`Error sending password reset email: ${error.message}`);
        }
        return { message: 'Password reset email sent successfully' };
    }
    async resetPassword(resetPasswordDto) {
        const users = await this.userModel.find({
            resetPasswordExpiry: { $gte: new Date() },
        });
        let matchedUser = null;
        for (const user of users) {
            if (user.resetPasswordToken) {
                const isMatch = await bcrypt.compare(resetPasswordDto.token, user.resetPasswordToken);
                if (isMatch) {
                    matchedUser = user;
                    break;
                }
            }
        }
        if (!matchedUser) {
            throw new common_1.BadRequestException('Invalid or expired reset token');
        }
        console.log(matchedUser);
        const saltRound = Number(process.env.SALT_ROUND) || 10;
        const salt = await bcrypt.genSalt(saltRound);
        matchedUser.password = await bcrypt.hash(resetPasswordDto.password, salt);
        matchedUser.resetPasswordToken = undefined;
        matchedUser.resetPasswordExpiry = undefined;
        await matchedUser.save();
        return { message: 'Password reset successful' };
    }
    async remove(id) {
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
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_1.Model,
        event_emitter_1.EventEmitter2,
        role_service_1.RoleService,
        als_service_1.AlsService,
        config_1.ConfigService,
        user_roles_service_1.UserRoleService])
], UserService);
//# sourceMappingURL=user.service.js.map