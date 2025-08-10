import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserRoleDto } from '../user-roles/dto/create-user-role.dto';
import { UserRole } from '../user-roles/user-roles.schema';

@Injectable()
export class UserRoleService {
  constructor(@InjectModel('UserRole') private roleModel: Model<UserRole>) {}

  async create(createRoleDto: CreateUserRoleDto) {
    const role = await this.roleModel.create(createRoleDto);
    const savedRole = await role.save();
    return savedRole;
  }
}
