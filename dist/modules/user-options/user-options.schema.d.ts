import { Document } from 'mongoose';
export declare class UserOptions extends Document {
    userId: string;
    key: string;
    value: string;
}
export declare const UserOptionsSchema: import("mongoose").Schema<UserOptions, import("mongoose").Model<UserOptions, any, any, any, Document<unknown, any, UserOptions, any> & UserOptions & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UserOptions, Document<unknown, {}, import("mongoose").FlatRecord<UserOptions>, {}> & import("mongoose").FlatRecord<UserOptions> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
