// src/modules/session/dto/create-session.dto.ts

import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSessionDto {
  @ApiProperty({
    pattern: '^[0-9a-f]{24}$',
    example: '60d21b4667d0d8992e610c85',
    description: 'MongoDB ObjectId of the user',
  })
  @IsString()
  userId: string;

  @ApiProperty({
    format: 'ipv4',
    example: '192.168.1.1',
    description: 'IP address of the user',
  })
  @IsString()
  ip: string;

  @ApiProperty({
    example:
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome',
    description: 'User agent string',
  })
  @IsString()
  userAgent: string;

  // @ApiProperty({
  //   enum: ['access', 'reset'],
  //   example: 'access',
  //   description: 'Type of session',
  // })
  // type: 'access' | 'reset';

  // @ApiProperty({
  //   example: 'password',
  //   description: 'Authentication method',
  // })
  // method: string;

  // @ApiProperty({
  //   format: 'date-time',
  //   readOnly: true,
  //   example: '2025-07-18T11:20:00.000Z',
  //   description: 'Session creation timestamp',
  // })
  // createdAt: Date;
}
