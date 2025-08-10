import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRoleService } from './user-roles.service';
import { UserRole, UserRoleSchema } from './user-roles.schema';
import { UserRolesController } from './user-roles.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: UserRole.name, schema: UserRoleSchema }]),
  ],
  controllers: [UserRolesController],
  providers: [UserRoleService],
  exports: [UserRoleService],
})
export class UserRoleModule {}
