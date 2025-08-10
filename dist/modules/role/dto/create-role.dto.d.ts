export declare enum RoleType {
    ADMIN = "Admin",
    USER = "User"
}
export declare class CreateRoleDto {
    name: string;
    type: RoleType;
}
