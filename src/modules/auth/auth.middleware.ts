import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request } from 'express';
import { AlsService } from '../als/als.service';

// interface AuthHeader extends Request{
//   headers: {
//     authorization?: string;
//   };
//   auth?: Express.Auth;
// }

interface AuthHeader extends Request {
  headers: {
    authorization?: string;
  };
  auth: Express.Auth;
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private authService: AuthService,
    private usersService: UserService,
    //Als Service and User Service UPdation
    private alsService: AlsService,
  ) {}
  async use(req: Request, res: any, next: NextFunction) {
    const auth: Express.Auth = {
      isAuthenticated: false,
    };

    req.auth = auth;

    try {
      const token = this.extractTokenFromHeader(req);

      if (token) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        const payload = await this.jwtService.verifyAsync(token, {
          secret: this.configService.getOrThrow('jwt.secret'),
        });

        const session = await this.authService.checkSession(payload.sub);

        if (session) {
          const user = await this.usersService.findById(payload.user.id);

          if (user) {
            auth.isAuthenticated = true;
            auth.user = user;
            auth.sub = payload.sub;
            auth.ip = req.ip;
            // auth.userAgent = req.userAgent;
            auth.userAgent = req.headers['user-agent'] || 'Unknown';
          }
        }
      }
    } catch (error) {
      Logger.log(error.message, 'AuthMiddleware');
    }

    return this.alsService.run(auth, () => next());
  }

  private extractTokenFromHeader(request: AuthHeader): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
