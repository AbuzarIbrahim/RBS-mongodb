import {
  Body,
  Controller,
  Request,
  Delete,
  Get,
  Param,
  Query,
  BadRequestException,
  // Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';
import Post from '../../common/decorators/post.decorator';
import Auth from '../../common/decorators/auth.decorator';
import ApiGetResponse from '../../common/decorators/api-get.decorator';
import ApiAcceptedResponseC from '../../common/decorators/api-accepted.decorator';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { CreateSessionDto } from '../session/dto/create-session.dto';
import { ExRequest } from '../../common/Types';
// import { Session } from '../session/entities/session.entity';

@Controller('auth')
@ApiTags('Auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  // @Auth(Action.Create, Session)
  @ApiOperation({
    summary: 'User login',
    description:
      'Authenticates a user and creates a new session. Captures IP address and user agent information for security tracking. Returns user details and authentication token upon successful login.',
  })
  @ApiCreatedResponse({
    description: 'Login successful',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(LoginDto),
        },
        {
          properties: {
            user: {
              $ref: getSchemaPath(CreateUserDto),
            },
          },
        },
      ],
    },
  })
  login(@Body() loginDto: LoginDto, @Request() req: ExRequest) {
    // assign ip and user agent
    if (!loginDto.ip) {
      loginDto.ip = req.ip || '';
    }

    if (!loginDto.userAgent) {
      loginDto.userAgent = req.headers['user-agent'] || '';
    }

    return this.authService.signIn(loginDto);
  }

  @Get()
  @Auth()
  @ApiOperation({
    summary: 'Get current session',
    description:
      'Retrieves information about the currently active session for the authenticated user. Requires a valid authentication token. Returns session details including creation time and device information.',
  })
  @ApiOkResponse({
    description: 'Get active session',
    type: CreateSessionDto,
  })
  async getSession(@Request() req: ExRequest) {
    if (req.auth && typeof req.auth.sub === 'string') {
      return this.authService.checkSession(req.auth.sub);
    }
    throw new BadRequestException(
      'Look like you are not authenticated ,Please try to Login again',
    );
  }

  @Get('sessions')
  // @Auth('read', Session)
  @Auth()
  @ApiOperation({
    summary: 'Get all active sessions',
    description:
      'Retrieves a paginated list of all active sessions for the authenticated user. Includes details about each session such as IP address, device information, and last activity timestamp.',
  })
  @ApiGetResponse({
    description: 'Get a list of active sessions',
    schema: getSchemaPath(CreateSessionDto),
  })
  async getSessions(
    @Request() req: ExRequest,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    if (req.auth && req.auth.user && typeof req.auth.user._id === 'string') {
      return this.authService.getSessions(
        req.auth.user._id,
        Number(page),
        Number(limit),
      );
    }
    throw new BadRequestException('User not authenticated');
  }
  @Delete()
  @Auth()
  @ApiOperation({
    summary: 'Logout from current session',
    description:
      'Terminates the current active session, effectively logging out the user. Removes the session token and cleans up associated session data.',
  })
  @ApiAcceptedResponseC({ description: 'Logged out successfully' })
  async logout(@Request() req: ExRequest) {
    if (typeof req.auth.sub === 'string' && req.auth.user) {
      await this.authService.deleteSession(req.auth.sub, req.auth.user);
    } else {
      throw new BadRequestException(
        'Invalid session or user not authenticated',
      );
    }
  }

  @Delete(':id')
  @Auth()
  @ApiOperation({
    summary: 'Revoke specific session',
    description:
      'Terminates a specific session identified by its ID. Can be used to logout from other devices or revoke suspicious sessions. Requires authentication and proper authorization.',
  })
  @ApiAcceptedResponseC({ description: 'Session revoked successfully' })
  async logoutById(@Request() req: ExRequest, @Param('id') id: string) {
    if (!req.auth.user) {
      throw new BadRequestException('User not authenticated');
    }
    await this.authService.deleteSession(id, req.auth.user);
  }
}
