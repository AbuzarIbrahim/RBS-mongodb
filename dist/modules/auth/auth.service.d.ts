import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { SessionService } from '../session/session.service';
import { UserService } from '../user/user.service';
export declare class AuthService {
    private readonly sessionsService;
    private readonly userService;
    private readonly jwtService;
    constructor(sessionsService: SessionService, userService: UserService, jwtService: JwtService);
    private createSession;
    getSessions(userId: string, page?: number, limit?: number): Promise<{
        count: number;
        page: number;
        totalCount: number;
        totalPages: number;
        results: import("../session/session.schema").SessionDocument[];
    }>;
    checkSession(id: string): Promise<import("../session/session.schema").SessionDocument | null>;
    signIn(loginDto: LoginDto): Promise<{
        token: string;
        user: import("mongoose").Document<unknown, {}, import("../user/user.schema").User, {}> & import("../user/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
    }>;
    deleteSession(sessionId: string, user: Express.User): Promise<import("../session/session.schema").SessionDocument | null>;
}
