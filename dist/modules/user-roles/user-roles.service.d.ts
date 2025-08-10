import { Model } from 'mongoose';
import { CreateUserRoleDto } from '../user-roles/dto/create-user-role.dto';
import { UserRole } from '../user-roles/user-roles.schema';
export declare class UserRoleService {
    private roleModel;
    constructor(roleModel: Model<UserRole>);
    create(createRoleDto: CreateUserRoleDto): Promise<import("mongoose").Document<unknown, {}, UserRole, {}> & UserRole & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
}
