import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleDto } from '../role/dto/create-role.dto';
import { AlsService } from '../als/als.service';
import { Model } from 'mongoose';
import { Role } from './role.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class RoleService {
  @InjectModel(Role.name) private roleModel: Model<Role>;
  constructor(private readonly alsService: AlsService) {}

  async create(createRoleDto: CreateRoleDto) {
    const newRole = await this.roleModel.create(createRoleDto);
    return newRole.save();
  }

  async findByRoleName(name: string) {
    name = name.toLowerCase();
    const role = await this.roleModel.findOne({ name });

    if (!role) {
      throw new NotFoundException(`Role with type ${name} not found`);
    }
    return role;
  }
}
