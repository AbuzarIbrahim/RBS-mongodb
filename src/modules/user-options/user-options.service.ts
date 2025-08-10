import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserOptionDto } from '../user-options/dto/create-user-options.dto';
import { UpdateUserOptionDto } from '../user-options/dto/update-user-options.dto';
import { UserService } from '../user/user.service';
import { UserOptions } from './user-options.schema';
@Injectable()
export class UserOptionsService {
  constructor(
    private userService: UserService,
    @InjectModel(UserOptions.name) private userOptionModel: Model<UserOptions>,
  ) {}

  async create(createUserOptionDto: CreateUserOptionDto) {
    const user = await this.userService.findById(createUserOptionDto.userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const userOption = new this.userOptionModel(createUserOptionDto);
    return await userOption.save();
  }

  async findAll(user: Express.User, id?: number) {
    // check user is admin
    if (user.type !== 'admin') {
      throw new UnauthorizedException(
        'You are not authorized to access this resource',
      );
    }

    if (id !== undefined) {
      const findUserOptions = await this.userOptionModel
        .find({
          userId: id,
        })
        .populate('userId');
      if (!findUserOptions.length) {
        throw new NotFoundException('UserOptions not found');
      }
      return findUserOptions;
    }

    const usersOptions = await this.userOptionModel.find().populate('userId');
    return usersOptions;
  }

  async findOne(user: Express.User) {
    const result = await this.userOptionModel.findOne({
      userId: user.id,
    });
    if (!result) {
      throw new BadRequestException(
        'No user Option found for user Id ' + user.id,
      );
    }
    return result;
  }

  update(id: number, updateUserOptionDto: UpdateUserOptionDto) {
    return this.userOptionModel.findByIdAndUpdate(id, updateUserOptionDto, {
      new: true,
    });
  }

  remove(id: number) {
    return this.userOptionModel.findByIdAndDelete(id);
  }
}
