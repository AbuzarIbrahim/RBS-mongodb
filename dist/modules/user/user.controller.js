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
exports.UserController = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("./user.service");
const create_user_dto_1 = require("./dto/create-user.dto");
const forgot_password_dto_1 = require("./dto/forgot-password.dto");
const reset_password_dto_1 = require("./dto/reset-password.dto");
const swagger_1 = require("@nestjs/swagger");
const common_2 = require("@nestjs/common");
const post_decorator_1 = require("../../common/decorators/post.decorator");
const auth_decorator_1 = require("../../common/decorators/auth.decorator");
const paginated_dto_1 = require("../../common/dto/paginated.dto");
const verify_user_dto_1 = require("./dto/verify-user-dto");
const resend_verification_dto_1 = require("./dto/resend-verification.dto");
const update_user_profile_dto_1 = require("./dto/update-user-profile.dto");
const user_schema_1 = require("./user.schema");
let UserController = class UserController {
    userService;
    constructor(userService) {
        this.userService = userService;
    }
    create(createUserDto) {
        return this.userService.create(createUserDto);
    }
    async verifyUser(verifyUserDto) {
        return this.userService.verifyUser(verifyUserDto.token);
    }
    findMe() {
        return this.userService.findOne();
    }
    async forgotPassword(forgotPasswordDto) {
        return this.userService.forgotPassword(forgotPasswordDto);
    }
    async resetPassword(resetPasswordDto) {
        return this.userService.resetPassword(resetPasswordDto);
    }
    async resendVerification(resendVerificationDto) {
        return this.userService.resendVerification(resendVerificationDto);
    }
    remove(id) {
        return this.userService.remove(id);
    }
    update(id, updateUserDto) {
        return this.userService.update(id, updateUserDto);
    }
};
exports.UserController = UserController;
__decorate([
    (0, post_decorator_1.default)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new user',
        description: 'This Api is a protected route that requires a valid JWT token to be passed in the authorization header of the request to access it . It will Create a new user and return the created user Only Admin can create a  user if the new user is an admin otherwise any one create a user but its type will be user by default (to assign roles to user you need to use userRoles endpoint if you dont have any role you are as a guest user)',
    }),
    (0, swagger_1.ApiForbiddenResponse)({
        description: 'Forbidden',
        schema: {
            type: 'object',
            properties: {
                message: { type: 'string', example: 'Forbidden' },
                statusCode: { type: 'number', example: 403 },
            },
        },
    }),
    (0, swagger_1.ApiOkResponse)({ description: 'Create a new user', type: create_user_dto_1.CreateUserDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "create", null);
__decorate([
    (0, post_decorator_1.default)('/verify'),
    (0, swagger_1.ApiOperation)({
        summary: 'Verify user email',
        description: 'This endpoint verifies the user email using the token received via email. It requires a valid token and email address to verify the user.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'User verified successfully',
        schema: {
            type: 'object',
            properties: {
                message: { type: 'string', example: 'User verified successfully' },
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [verify_user_dto_1.verifyUserDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "verifyUser", null);
__decorate([
    (0, common_2.Get)('/me'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get current user profile',
        description: "This endpoint returns the profile information of the currently authenticated user. It requires a valid JWT token in the authorization header. The endpoint uses the token to identify and return the user's details including their basic information, roles, and permissions.",
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UserController.prototype, "findMe", null);
__decorate([
    (0, common_2.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all users with pagination and filters',
        description: 'This endpoint returns a paginated list of users with optional filtering capabilities. You can filter by user ID, type (Admin/User), and sort the results. The response includes pagination metadata like total count and pages. Default page size is 10 items.',
    }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({
        name: 'id',
        required: false,
        type: Number,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'type',
        required: false,
        type: String,
        enum: ['admin', 'User'],
    }),
    (0, swagger_1.ApiQuery)({
        name: 'sort',
        required: false,
        type: String,
        enum: ['ASC', 'DESC'],
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Get all blogs with filters',
        type: paginated_dto_1.PaginatedDto,
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(paginated_dto_1.PaginatedDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(create_user_dto_1.CreateUserDto) },
                        },
                    },
                },
            ],
        },
    }),
    (0, post_decorator_1.default)('forgot-password'),
    (0, swagger_1.ApiOperation)({
        summary: 'Request password reset',
        description: 'Send a password reset email to the user with a reset link',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Password reset email sent successfully',
        schema: {
            type: 'object',
            properties: {
                message: {
                    type: 'string',
                    example: 'Password reset email sent successfully',
                },
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [forgot_password_dto_1.ForgotPasswordDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "forgotPassword", null);
__decorate([
    (0, post_decorator_1.default)('reset-password'),
    (0, swagger_1.ApiOperation)({
        summary: 'Reset password',
        description: 'Reset user password using the token received via email',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Password reset successful',
        schema: {
            type: 'object',
            properties: {
                message: { type: 'string', example: 'Password reset successful' },
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [reset_password_dto_1.ResetPasswordDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "resetPassword", null);
__decorate([
    (0, post_decorator_1.default)('resend-verification'),
    (0, swagger_1.ApiOperation)({
        summary: 'Resend verification email',
        description: 'Request a new verification email for unverified users',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Verification email resent successfully',
        schema: {
            type: 'object',
            properties: {
                message: {
                    type: 'string',
                    example: 'Verification email resent successfully',
                },
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [resend_verification_dto_1.ResendVerificationDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "resendVerification", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, auth_decorator_1.default)(),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, auth_decorator_1.default)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Update user profile',
        description: 'Update user name and phone number. Requires authentication.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'User updated successfully',
        type: user_schema_1.User,
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_profile_dto_1.UpdateUserProfileDto]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "update", null);
exports.UserController = UserController = __decorate([
    (0, common_1.Controller)('users'),
    (0, swagger_1.ApiTags)('Users'),
    __metadata("design:paramtypes", [user_service_1.UserService])
], UserController);
//# sourceMappingURL=user.controller.js.map