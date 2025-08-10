import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class UpdateUserProfileDto {
  @ApiProperty({ required: false, example: 'jhon' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false, example: 123456789 })
  @IsOptional()
  phone?: number;
}
