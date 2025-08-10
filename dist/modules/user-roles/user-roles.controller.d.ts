import { UserRoleService } from './user-roles.service';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { UserRole } from './user-roles.schema';
export declare class UserRolesController {
    private readonly userRoleService;
    constructor(userRoleService: UserRoleService);
    create(createUserRoleDto: CreateUserRoleDto): Promise<import("mongoose").Document<unknown, {}, UserRole, {}> & UserRole & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
}
