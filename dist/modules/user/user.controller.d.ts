import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { verifyUserDto } from './dto/verify-user-dto';
import { ResendVerificationDto } from './dto/resend-verification.dto';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import { User } from './user.schema';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    create(createUserDto: CreateUserDto): Promise<import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    verifyUser(verifyUserDto: verifyUserDto): Promise<{
        message: string;
    }>;
    findMe(): Promise<import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    forgotPassword(forgotPasswordDto: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    resendVerification(resendVerificationDto: ResendVerificationDto): Promise<{
        message: string;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
    update(id: string, updateUserDto: UpdateUserProfileDto): Promise<import("mongoose").Document<unknown, {}, User, {}> & User & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
}
