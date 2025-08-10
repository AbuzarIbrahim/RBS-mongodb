import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const token = request.headers.authorization;
    if (!token) {
      throw new UnauthorizedException('Look Like You Are Not Authorized');
    }

    if (!request.auth.isAuthenticated) {
      // Error when token is provided but not valid
      throw new UnauthorizedException(
        'Token is invalid or has expired. Please login again.',
      );
    }
    return true;
  }
}
