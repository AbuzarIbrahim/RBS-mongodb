import { Document, HydratedDocument } from 'mongoose';
export declare enum RoleType {
    SUPERADMIN = "superadmin",
    ADMIN = "admin",
    TUTOR = "tutor",
    INSTITUTE = "institute",
    STUDENT = "student",
    SEO = "seo",
    STAFF = "staff",
    USER = "user"
}
export declare class Role extends Document {
    name: string;
    type: RoleType;
}
export declare const RoleSchema: import("mongoose").Schema<Role, import("mongoose").Model<Role, any, any, any, Document<unknown, any, Role, any> & Role & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Role, Document<unknown, {}, import("mongoose").FlatRecord<Role>, {}> & import("mongoose").FlatRecord<Role> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
export type RoleDocument = HydratedDocument<Role>;
