import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class ResendVerificationDto {
  @ApiProperty({
    description: 'Email address of the user to resend verification',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
