import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { UserOptionsService } from './user-options.service';
import { CreateUserOptionDto } from './dto/create-user-options.dto';
import { UpdateUserOptionDto } from './dto/update-user-options.dto';
import { ExRequest } from '../../common/Types/index';
import {
  ApiQuery,
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiResponse,
} from '@nestjs/swagger';

@Controller('user-options')
@ApiTags('User Options')
export class UserOptionsController {
  constructor(private readonly userOptionsService: UserOptionsService) {}

  @Post()
  // @Auth(Action.Create, UserOption)
  @ApiOperation({
    summary: 'Create user options',
    description:
      'Creates new user-specific options and preferences. These can include UI preferences, notification settings, and other customizable user settings.',
  })
  @ApiCreatedResponse({ type: CreateUserOptionDto })
  create(@Body() createUserOptionDto: CreateUserOptionDto) {
    return this.userOptionsService.create(createUserOptionDto);
  }

  @Get('/me')
  // @Auth(Action.Read, UserOption)
  @ApiOperation({
    summary: 'Get current user options',
    description:
      'Retrieves all options and preferences for the currently authenticated user. Returns personalized settings like UI preferences and notification configurations.',
  })
  @ApiOkResponse({ type: CreateUserOptionDto })
  findMe(@Request() req: ExRequest) {
    const user = req.auth?.user;
    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }
    return this.userOptionsService.findOne(user);
  }

  @Get(':id')
  // @Auth(Action.Read, UserOption)
  @ApiOperation({
    summary: 'Get user options by ID',
    description:
      "Retrieves all options and preferences for a specific user identified by their ID. Requires proper authorization to access other users' settings.",
  })
  @ApiQuery({ name: 'userId', required: false, type: Number })
  @ApiOkResponse({ type: [CreateUserOptionDto] })
  findOne(@Request() req: ExRequest, @Query('userId') id?: number) {
    const user = req.auth?.user;
    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }
    return this.userOptionsService.findAll(user, id);
  }

  @Patch(':id')
  // @Auth(Action.Update, UserOption)
  @ApiOperation({
    summary: 'Update user options',
    description:
      "Updates existing user options and preferences. Can modify multiple settings at once. Changes are immediately reflected in the user's experience.",
  })
  @ApiOkResponse({ type: UpdateUserOptionDto })
  update(
    @Param('id') id: string,
    @Body() updateUserOptionDto: UpdateUserOptionDto,
  ) {
    return this.userOptionsService.update(+id, updateUserOptionDto);
  }

  @Delete(':id')
  // @Auth(Action.Delete, UserOption)
  @ApiOperation({
    summary: 'Delete user options',
    description:
      'Removes specific user options, reverting them to system defaults. This operation cannot be undone. Use with caution.',
  })
  @ApiResponse({
    status: 200,
    description: 'User options successfully deleted',
  })
  remove(@Param('id') id: string) {
    return this.userOptionsService.remove(+id);
  }
}
