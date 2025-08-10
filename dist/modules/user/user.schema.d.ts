import { Document, HydratedDocument } from 'mongoose';
export declare class User extends Document {
    _id: string;
    email: string;
    password: string;
    phone: number;
    type: string;
    isVerified: boolean;
    resetPasswordToken?: string;
    resetPasswordExpiry?: Date;
    verificationToken?: string;
    registered_on?: number;
    status?: number;
    is_deleted?: number;
    last_active?: number;
    name?: string;
}
export declare const UserSchema: import("mongoose").Schema<User, import("mongoose").Model<User, any, any, any, Document<unknown, any, User, any> & User & Required<{
    _id: string;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, User, Document<unknown, {}, import("mongoose").FlatRecord<User>, {}> & import("mongoose").FlatRecord<User> & Required<{
    _id: string;
}> & {
    __v: number;
}>;
export type UserDocument = HydratedDocument<User>;
