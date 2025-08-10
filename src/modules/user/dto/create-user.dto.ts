import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
  IsOptional,
  IsEnum,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'The user email address',
    example: 'abuzar@example.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'The user password (must be secure)',
    example: 'strongpassword123',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(30)
  password: string;

  @ApiProperty({
    description: 'The user mobile number',
    example: '+919876543210',
  })
  @IsNotEmpty()
  @IsString()
  phone: string;

  @ApiProperty({
    description: 'The user first name',
    example: 'abuzar',
  })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  firstName?: string;

  @ApiProperty({
    description: 'The user last name',
    example: 'ibrahim',
  })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  lastName?: string;

  @ApiProperty({
    description: 'The user type',
    example: 'User',
    default: 'User',
    enum: ['Admin', 'User'],
  })
  @IsEnum(['Admin', 'User'])
  type: string;
}
