import { UserOptionsService } from './user-options.service';
import { CreateUserOptionDto } from './dto/create-user-options.dto';
import { UpdateUserOptionDto } from './dto/update-user-options.dto';
import { ExRequest } from '../../common/Types/index';
export declare class UserOptionsController {
    private readonly userOptionsService;
    constructor(userOptionsService: UserOptionsService);
    create(createUserOptionDto: CreateUserOptionDto): Promise<import("mongoose").Document<unknown, {}, import("./user-options.schema").UserOptions, {}> & import("./user-options.schema").UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findMe(req: ExRequest): Promise<import("mongoose").Document<unknown, {}, import("./user-options.schema").UserOptions, {}> & import("./user-options.schema").UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findOne(req: ExRequest, id?: number): Promise<(import("mongoose").Document<unknown, {}, import("./user-options.schema").UserOptions, {}> & import("./user-options.schema").UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    update(id: string, updateUserOptionDto: UpdateUserOptionDto): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("./user-options.schema").UserOptions, {}> & import("./user-options.schema").UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("./user-options.schema").UserOptions, {}> & import("./user-options.schema").UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./user-options.schema").UserOptions, "findOneAndUpdate", {}>;
    remove(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("./user-options.schema").UserOptions, {}> & import("./user-options.schema").UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("./user-options.schema").UserOptions, {}> & import("./user-options.schema").UserOptions & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./user-options.schema").UserOptions, "findOneAndDelete", {}>;
}
