import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum RoleType {
  ADMIN = 'Admin',
  USER = 'User',
}

export class CreateRoleDto {
  @ApiProperty({ description: 'Name of the role' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Type of the role',
    enum: RoleType,
    default: RoleType.USER,
  })
  @IsEnum(RoleType)
  @IsNotEmpty()
  type: RoleType;
}
