import { User } from '../user/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { RoleService } from '../role/role.service';
import { AlsService } from '../als/als.service';
import { UserRoleService } from '../user-roles/user-roles.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ConfigService } from '@nestjs/config';
import { ResendVerificationDto } from './dto/resend-verification.dto';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import { Model } from 'mongoose';
export declare class UserService {
    private userModel;
    private eventEmitter;
    private roleService;
    private alsService;
    private configService;
    private userRoleService;
    constructor(userModel: Model<User>, eventEmitter: EventEmitter2, roleService: RoleService, alsService: AlsService, configService: ConfigService, userRoleService: UserRoleService);
    create(createUserDto: CreateUserDto): Promise<import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    verifyUser(token: string): Promise<{
        message: string;
    }>;
    findOne(): Promise<import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    findByEmail(email: string): Promise<(import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    update(id: string, updateUserDto: UpdateUserProfileDto): Promise<import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    resendVerification(resendVerificationDto: ResendVerificationDto): Promise<{
        message: string;
    }>;
    forgotPassword(forgotPasswordDto: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
