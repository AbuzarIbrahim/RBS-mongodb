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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const session_service_1 = require("../session/session.service");
const user_service_1 = require("../user/user.service");
const bcrypt_1 = require("bcrypt");
let AuthService = class AuthService {
    sessionsService;
    userService;
    jwtService;
    constructor(sessionsService, userService, jwtService) {
        this.sessionsService = sessionsService;
        this.userService = userService;
        this.jwtService = jwtService;
    }
    async createSession(userId, loginDto) {
        return this.sessionsService.create({
            userId,
            ip: loginDto.ip,
            userAgent: loginDto.userAgent,
        });
    }
    async getSessions(userId, page = 1, limit = 10) {
        const sessions = await this.sessionsService.getValidSessions(userId, page, limit);
        return sessions;
    }
    checkSession(id) {
        return this.sessionsService.validateSession(id);
    }
    async signIn(loginDto) {
        const { login, password } = loginDto;
        const user = await this.userService.findByEmail(login);
        if (!user) {
            throw new common_1.BadRequestException('Email or Password is incorrect');
        }
        const isValid = await (0, bcrypt_1.compare)(password, user.password);
        if (!isValid) {
            throw new common_1.BadRequestException('Email or Password is incorrect');
        }
        const session = await this.createSession(user.id, loginDto);
        const { id } = user;
        const payload = { sub: session.id, user: { id, login } };
        if (user.isVerified === false && user.type !== 'admin') {
            throw new common_1.BadRequestException('Email is not verified');
        }
        return {
            token: await this.jwtService.signAsync(payload),
            user,
        };
    }
    async deleteSession(sessionId, user) {
        const session = await this.sessionsService.validateSession(sessionId);
        if (!session) {
            throw new common_1.NotFoundException('Session not found');
        }
        const result = await this.sessionsService.invalidateSession(sessionId);
        return result;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [session_service_1.SessionService,
        user_service_1.UserService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map