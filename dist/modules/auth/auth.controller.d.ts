import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ExRequest } from '../../common/Types';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto, req: ExRequest): Promise<{
        token: string;
        user: import("mongoose").Document<unknown, {}, import("../user/user.schema").User, {}> & import("../user/user.schema").User & Required<{
            _id: string;
        }> & {
            __v: number;
        };
    }>;
    getSession(req: ExRequest): Promise<import("../session/session.schema").SessionDocument | null>;
    getSessions(req: ExRequest, page?: number, limit?: number): Promise<{
        count: number;
        page: number;
        totalCount: number;
        totalPages: number;
        results: import("../session/session.schema").SessionDocument[];
    }>;
    logout(req: ExRequest): Promise<void>;
    logoutById(req: ExRequest, id: string): Promise<void>;
}
