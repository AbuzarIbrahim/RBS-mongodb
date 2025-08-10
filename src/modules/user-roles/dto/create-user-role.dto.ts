import { IsNotEmpty, IsMongoId, IsNumber } from 'class-validator';

export class CreateUserRoleDto {
  @IsNotEmpty()
  @IsMongoId()
  userId: string;

  @IsNotEmpty()
  @IsMongoId()
  roleId: string;

  @IsNotEmpty()
  @IsNumber()
  order: number;
}
