import { Global, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import JwtProvider from './provider/jwt.provider';
import { SessionModule } from '../session/session.module';
import { UserModule } from '../user/user.module';
import { AlsModule } from '../als/als.module';
@Global()
@Module({
  imports: [JwtProvider, SessionModule, UserModule, AlsModule],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
