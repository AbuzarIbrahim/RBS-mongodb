import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigProvider } from './global/providers/config.provider';
import dbconnect from './global/dbconnect';
import { SessionModule } from './modules/session/session.module';
import { UserModule } from './modules/user/user.module';
import { UserOptionsModule } from './modules/user-options/user-options.module';
import { RoleModule } from './modules/role/role.module';
import { UserRoleModule } from './modules/user-roles/user-roles.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigProvider,
    dbconnect,
    SessionModule,
    UserModule,
    UserOptionsModule,
    RoleModule,
    UserRoleModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
