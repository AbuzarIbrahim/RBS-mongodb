import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIP, IsOptional, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    format: 'email',
    writeOnly: true,
  })
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
  @Transform(({ value }) => value.toLowerCase())
  login: string;

  @ApiProperty({
    writeOnly: true,
  })
  @IsString()
  password: string;

  @IsIP()
  @IsOptional()
  ip: string;

  @IsString()
  @IsOptional()
  userAgent: string;

  @ApiProperty({
    readOnly: true,
    example: 'ey...',
  })
  token: string;
}
