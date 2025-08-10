import { Controller, Body, Delete, Param, Patch } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import {
  // ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';

import { Get } from '@nestjs/common';
import Post from '../../common/decorators/post.decorator';
import Auth from '../../common/decorators/auth.decorator';
import { PaginatedDto } from '../../common/dto/paginated.dto';
import { verifyUserDto } from './dto/verify-user-dto';
import { ResendVerificationDto } from './dto/resend-verification.dto';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import { User } from './user.schema';
// import { UserPermissionsDto } from './dto/user-permissions.dto';
// import { UserRolesDto } from './dto/user-roles.dto';
// import { RegisterUserDto } from './dto/register-user-dto';

@Controller('users')
@ApiTags('Users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    // private readonly mailerService: MailerService,
  ) {}

  /**
   * @description Create a new user
   */
  @Post()
  // @ApiBearerAuth()
  // @Auth(Action.Create, User)
  @ApiOperation({
    summary: 'Create a new user',
    description:
      'This Api is a protected route that requires a valid JWT token to be passed in the authorization header of the request to access it . It will Create a new user and return the created user Only Admin can create a  user if the new user is an admin otherwise any one create a user but its type will be user by default (to assign roles to user you need to use userRoles endpoint if you dont have any role you are as a guest user)',
  })

  // @UseGuards(AbilityGuard)
  @ApiForbiddenResponse({
    description: 'Forbidden',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Forbidden' },
        statusCode: { type: 'number', example: 403 },
      },
    },
  })
  @ApiOkResponse({ description: 'Create a new user', type: CreateUserDto })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  // @Get()
  // @Auth()
  // findAll() {
  //   return this.userService.findAll();
  // }

  // @Post()
  // @Version('2')
  // @ApiBearerAuth()
  // // @UseGuards(AbilityGuard)
  // @ApiForbiddenResponse({
  //   description: 'Forbidden',
  //   schema: {
  //     type: 'object',
  //     properties: {
  //       message: { type: 'string', example: 'Forbidden' },
  //       statusCode: { type: 'number', example: 403 },
  //     },
  //   },
  // })
  // @ApiOkResponse({ description: 'register new user', type: RegisterUserDto })
  // createv2(@Body() registerUserDto: RegisterUserDto) {
  //   return this.userService.createV2(registerUserDto);
  // }

  // @Get()
  // @Auth()
  // findAll(@Request() req: ExRequest) {
  //   const user = req.auth?.user;
  //   return this.userService.findAll(user);
  // }
  @Post('/verify')
  @ApiOperation({
    summary: 'Verify user email',
    description:
      'This endpoint verifies the user email using the token received via email. It requires a valid token and email address to verify the user.',
  })
  @ApiOkResponse({
    description: 'User verified successfully',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'User verified successfully' },
      },
    },
  })
  async verifyUser(@Body() verifyUserDto: verifyUserDto) {
    return this.userService.verifyUser(verifyUserDto.token);
  }
  @Get('/me')
  // @Auth()
  @ApiOperation({
    summary: 'Get current user profile',
    description:
      "This endpoint returns the profile information of the currently authenticated user. It requires a valid JWT token in the authorization header. The endpoint uses the token to identify and return the user's details including their basic information, roles, and permissions.",
  })
  findMe() {
    return this.userService.findOne();
  }

  // @Get('findAll/:id')
  // @Auth(Action.Read, User)
  // @ApiQuery({ name: 'userId', required: false, type: Number })
  // findOne(@Request() req: ExRequest, @Query('userId') id?: number) {
  //   const user = req.auth?.user;
  //   return this.userService.findAll(user, id);
  // }
  @Get()
  @ApiOperation({
    summary: 'Get all users with pagination and filters',
    description:
      'This endpoint returns a paginated list of users with optional filtering capabilities. You can filter by user ID, type (Admin/User), and sort the results. The response includes pagination metadata like total count and pages. Default page size is 10 items.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({
    name: 'id',
    required: false,
    type: Number,
  })
  @ApiQuery({
    name: 'type',
    required: false,
    type: String,
    enum: ['admin', 'User'],
  })
  @ApiQuery({
    name: 'sort',
    required: false,
    type: String,
    enum: ['ASC', 'DESC'],
  })
  @ApiOkResponse({
    description: 'Get all blogs with filters',
    type: PaginatedDto,
    schema: {
      allOf: [
        { $ref: getSchemaPath(PaginatedDto) },
        {
          properties: {
            data: {
              type: 'array',
              items: { $ref: getSchemaPath(CreateUserDto) },
            },
          },
        },
      ],
    },
  })
  // findAll(
  //   @Query('page') page = 1,
  //   @Query('limit') limit = 10,
  //   @Query('id') id?: number,
  //   @Query('type') type?: string,
  //   @Query('sort') sort?: string,
  // ) {
  //   const filters: any = {};

  //   if (id) filters.id = id;
  //   if (type) filters.type = type;
  //   if (sort) filters.sort = sort;
  //   return this.userService.findAll(filters, page, limit);
  // }
  @Post('forgot-password')
  @ApiOperation({
    summary: 'Request password reset',
    description: 'Send a password reset email to the user with a reset link',
  })
  @ApiOkResponse({
    description: 'Password reset email sent successfully',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: 'Password reset email sent successfully',
        },
      },
    },
  })
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.userService.forgotPassword(forgotPasswordDto);
  }

  @Post('reset-password')
  @ApiOperation({
    summary: 'Reset password',
    description: 'Reset user password using the token received via email',
  })
  @ApiOkResponse({
    description: 'Password reset successful',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Password reset successful' },
      },
    },
  })
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.userService.resetPassword(resetPasswordDto);
  }

  @Post('resend-verification')
  @ApiOperation({
    summary: 'Resend verification email',
    description: 'Request a new verification email for unverified users',
  })
  @ApiOkResponse({
    description: 'Verification email resent successfully',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: 'Verification email resent successfully',
        },
      },
    },
  })
  async resendVerification(
    @Body() resendVerificationDto: ResendVerificationDto,
  ) {
    return this.userService.resendVerification(resendVerificationDto);
  }

  @Delete(':id')
  @Auth()
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }

  @Patch(':id')
  @Auth()
  @ApiOperation({
    summary: 'Update user profile',
    description: 'Update user name and phone number. Requires authentication.',
  })
  @ApiOkResponse({
    description: 'User updated successfully',
    type: User,
  })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserProfileDto) {
    return this.userService.update(id, updateUserDto);
  }
}

//   @Post(':id/permissions')
//   @Auth()
//   updatePermissions(
//     @Param('id') id: string,
//     @Body() userPermissionsDto: UserPermissionsDto,
//   ) {
//     return this.userService.updatePermissions(id, userPermissionsDto);
//   }

//   @Post(':id/roles')
//   @Auth()
//   updateRoles(@Param('id') id: string, @Body() userRolesDto: UserRolesDto) {
//     return this.userService.updateRoles(id, userRolesDto);
//   }

//   @Delete(':id')
//   @Auth()
//   remove(@Param('id') id: string, @Request() req: ExRequest) {
//     const user = req.auth?.user;
//     return this.userService.remove(id, user);
//   }
//   // @OnEvent('user.created.success')
//   // handleUserCreatedEvent(user, CreateUserDto) {
//   //   // send mail to user
//   //   this.mailerService.sendMail({
//   //     to: user.email,
//   //     subject: 'Account created',
//   //     template: 'account-created',
//   //     context: {
//   //       user,
//   //     },
//   //   });
//   // }
//   /**
//    * @description Get user profile
//    */
//   // @ApiOkResponse({ description: 'Get user profile', type: CreateUserDto })
//   // @Auth()
//   // @Get('profile')
//   // getProfile(@Request() req: ExRequest) {
//   //   console.log(Object.keys(req));
//   //   return this.userService.findById(req.auth.user.id);
//   // }

//   /**
//    * @description Get user profile
//    */
//   // @ApiOkResponse({ description: 'Get user profile', type: CreateUserDto })
//   // @Auth()
//   // @Get('admin')
//   // getProfileAdmin(@Request() req: ExRequest) {
//   //   console.log('here');
//   //   return this.userService.findById(req.auth.user.id);
//   // }

//   // @Get(':id')
//   // findOne(@Param('id') id: string) {
//   //   return this.userService.findOne(+id);
//   // }

//   // @Patch(':id')
//   // update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
//   //   return this.userService.update(+id, updateUserDto);
//   // }

//   // @Delete(':id')
//   // remove(@Param('id') id: string) {
//   //   return this.userService.remove(+id);
//   // }
// }
