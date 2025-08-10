import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserOptionsService } from './user-options.service';
import { UserOptionsController } from './user-options.controller';
import { UserOptions, UserOptionsSchema } from './user-options.schema';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserOptions.name, schema: UserOptionsSchema },
    ]),
    UserModule,
  ],
  controllers: [UserOptionsController],
  providers: [UserOptionsService],
  exports: [UserOptionsService],
})
export class UserOptionsModule {}
