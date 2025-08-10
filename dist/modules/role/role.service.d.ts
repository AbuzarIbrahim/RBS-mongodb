import { CreateRoleDto } from '../role/dto/create-role.dto';
import { AlsService } from '../als/als.service';
import { Role } from './role.schema';
export declare class RoleService {
    private readonly alsService;
    private roleModel;
    constructor(alsService: AlsService);
    create(createRoleDto: CreateRoleDto): Promise<import("mongoose").Document<unknown, {}, Role, {}> & Role & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findByRoleName(name: string): Promise<import("mongoose").Document<unknown, {}, Role, {}> & Role & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
}
