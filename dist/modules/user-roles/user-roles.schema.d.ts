import { Document } from 'mongoose';
export declare class UserRole extends Document {
    _id: string;
    userId: string;
    roleId: string;
    order: number;
}
export declare const UserRoleSchema: import("mongoose").Schema<UserRole, import("mongoose").Model<UserRole, any, any, any, Document<unknown, any, UserRole, any> & UserRole & Required<{
    _id: string;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UserRole, Document<unknown, {}, import("mongoose").FlatRecord<UserRole>, {}> & import("mongoose").FlatRecord<UserRole> & Required<{
    _id: string;
}> & {
    __v: number;
}>;
