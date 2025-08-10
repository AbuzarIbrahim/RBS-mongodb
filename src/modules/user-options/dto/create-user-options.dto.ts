import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateUserOptionDto {
  @ApiProperty({ description: 'Key of the option' })
  @IsString()
  @IsNotEmpty()
  key: string;

  @ApiProperty({ description: 'Value of the option' })
  @IsString()
  @IsNotEmpty()
  value: string;

  @ApiProperty({ description: 'Id of the user' })
  @IsString()
  @IsNotEmpty()
  userId: string;
}
