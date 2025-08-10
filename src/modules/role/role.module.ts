import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RoleService } from './role.service';
import { AlsModule } from '../als/als.module';
import { Role, RoleSchema } from './role.schema';

@Module({
  imports: [
    AlsModule,
    MongooseModule.forFeature([{ name: Role.name, schema: RoleSchema }]),
  ],
  providers: [RoleService],
  exports: [RoleService],
})
export class RoleModule {}
