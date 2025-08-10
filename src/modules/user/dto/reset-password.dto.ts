import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ResetPasswordDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  token: string;

  @ApiProperty({
    description:
      'Password must contain at least 8 characters, one uppercase letter, one number, and one special character',
  })
  @IsNotEmpty()
  @IsString()
  //   @MinLength(8)
  //   @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
  //     message:
  //       'Password must contain at least 8 characters, one uppercase letter, one number, and one special character',
  //   })
  password: string;
}
