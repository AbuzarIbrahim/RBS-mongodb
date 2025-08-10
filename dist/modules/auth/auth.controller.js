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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const login_dto_1 = require("./dto/login.dto");
const swagger_1 = require("@nestjs/swagger");
const post_decorator_1 = require("../../common/decorators/post.decorator");
const auth_decorator_1 = require("../../common/decorators/auth.decorator");
const api_get_decorator_1 = require("../../common/decorators/api-get.decorator");
const api_accepted_decorator_1 = require("../../common/decorators/api-accepted.decorator");
const create_user_dto_1 = require("../user/dto/create-user.dto");
const create_session_dto_1 = require("../session/dto/create-session.dto");
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    login(loginDto, req) {
        if (!loginDto.ip) {
            loginDto.ip = req.ip || '';
        }
        if (!loginDto.userAgent) {
            loginDto.userAgent = req.headers['user-agent'] || '';
        }
        return this.authService.signIn(loginDto);
    }
    async getSession(req) {
        if (req.auth && typeof req.auth.sub === 'string') {
            return this.authService.checkSession(req.auth.sub);
        }
        throw new common_1.BadRequestException('Look like you are not authenticated ,Please try to Login again');
    }
    async getSessions(req, page = 1, limit = 10) {
        if (req.auth && req.auth.user && typeof req.auth.user._id === 'string') {
            return this.authService.getSessions(req.auth.user._id, Number(page), Number(limit));
        }
        throw new common_1.BadRequestException('User not authenticated');
    }
    async logout(req) {
        if (typeof req.auth.sub === 'string' && req.auth.user) {
            await this.authService.deleteSession(req.auth.sub, req.auth.user);
        }
        else {
            throw new common_1.BadRequestException('Invalid session or user not authenticated');
        }
    }
    async logoutById(req, id) {
        if (!req.auth.user) {
            throw new common_1.BadRequestException('User not authenticated');
        }
        await this.authService.deleteSession(id, req.auth.user);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, post_decorator_1.default)(),
    (0, swagger_1.ApiOperation)({
        summary: 'User login',
        description: 'Authenticates a user and creates a new session. Captures IP address and user agent information for security tracking. Returns user details and authentication token upon successful login.',
    }),
    (0, swagger_1.ApiCreatedResponse)({
        description: 'Login successful',
        schema: {
            allOf: [
                {
                    $ref: (0, swagger_1.getSchemaPath)(login_dto_1.LoginDto),
                },
                {
                    properties: {
                        user: {
                            $ref: (0, swagger_1.getSchemaPath)(create_user_dto_1.CreateUserDto),
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Get)(),
    (0, auth_decorator_1.default)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Get current session',
        description: 'Retrieves information about the currently active session for the authenticated user. Requires a valid authentication token. Returns session details including creation time and device information.',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Get active session',
        type: create_session_dto_1.CreateSessionDto,
    }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getSession", null);
__decorate([
    (0, common_1.Get)('sessions'),
    (0, auth_decorator_1.default)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all active sessions',
        description: 'Retrieves a paginated list of all active sessions for the authenticated user. Includes details about each session such as IP address, device information, and last activity timestamp.',
    }),
    (0, api_get_decorator_1.default)({
        description: 'Get a list of active sessions',
        schema: (0, swagger_1.getSchemaPath)(create_session_dto_1.CreateSessionDto),
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getSessions", null);
__decorate([
    (0, common_1.Delete)(),
    (0, auth_decorator_1.default)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Logout from current session',
        description: 'Terminates the current active session, effectively logging out the user. Removes the session token and cleans up associated session data.',
    }),
    (0, api_accepted_decorator_1.default)({ description: 'Logged out successfully' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, auth_decorator_1.default)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Revoke specific session',
        description: 'Terminates a specific session identified by its ID. Can be used to logout from other devices or revoke suspicious sessions. Requires authentication and proper authorization.',
    }),
    (0, api_accepted_decorator_1.default)({ description: 'Session revoked successfully' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logoutById", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    (0, swagger_1.ApiTags)('Auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map