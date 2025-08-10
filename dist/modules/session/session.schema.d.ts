import { Document } from 'mongoose';
export declare class Session extends Document {
    userId: number;
    ip: string;
    userAgent: string;
}
export type SessionDocument = Session & Document;
export declare const SessionSchema: import("mongoose").Schema<Session, import("mongoose").Model<Session, any, any, any, Document<unknown, any, Session, any> & Session & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Session, Document<unknown, {}, import("mongoose").FlatRecord<Session>, {}> & import("mongoose").FlatRecord<Session> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
