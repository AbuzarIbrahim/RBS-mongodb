import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { NestMiddleware } from '@nestjs/common';
import { NextFunction, Request } from 'express';
import { AlsService } from '../als/als.service';
export declare class AuthMiddleware implements NestMiddleware {
    private jwtService;
    private configService;
    private authService;
    private usersService;
    private alsService;
    constructor(jwtService: JwtService, configService: ConfigService, authService: AuthService, usersService: UserService, alsService: AlsService);
    use(req: Request, res: any, next: NextFunction): Promise<void>;
    private extractTokenFromHeader;
}
