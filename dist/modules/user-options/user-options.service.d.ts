import { Model } from 'mongoose';
import { CreateUserOptionDto } from '../user-options/dto/create-user-options.dto';
import { UpdateUserOptionDto } from '../user-options/dto/update-user-options.dto';
import { UserService } from '../user/user.service';
import { UserOptions } from './user-options.schema';
export declare class UserOptionsService {
    private userService;
    private userOptionModel;
    constructor(userService: UserService, userOptionModel: Model<UserOptions>);
    create(createUserOptionDto: CreateUserOptionDto): Promise<import("mongoose").Document<unknown, {}, UserOptions, {}> & UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(user: Express.User, id?: number): Promise<(import("mongoose").Document<unknown, {}, UserOptions, {}> & UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    findOne(user: Express.User): Promise<import("mongoose").Document<unknown, {}, UserOptions, {}> & UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    update(id: number, updateUserOptionDto: UpdateUserOptionDto): import("mongoose").Query<(import("mongoose").Document<unknown, {}, UserOptions, {}> & UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, UserOptions, {}> & UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, UserOptions, "findOneAndUpdate", {}>;
    remove(id: number): import("mongoose").Query<(import("mongoose").Document<unknown, {}, UserOptions, {}> & UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, UserOptions, {}> & UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, UserOptions, "findOneAndDelete", {}>;
}
