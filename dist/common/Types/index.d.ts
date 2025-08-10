export declare enum UserTypeeEnum {
    SUPER_ADMIN = "SUPER_ADMIN",
    USER = "USER"
}
export declare enum BasicActionsEnum {
    SET = "SET",
    ADD = "ADD",
    REMOVE = "REMOVE"
}
export type UserTypes = keyof typeof UserTypeeEnum | UserTypeeEnum;
export type BasicActions = keyof typeof BasicActionsEnum | BasicActionsEnum;
export interface NoticeData {
    message: string;
    severity: 'success' | 'error' | 'info' | 'warning';
}
export interface NotificationData {
    id: string;
    type?: string;
    title: string;
    content: string;
    icon?: string;
    link?: string;
}
export type EventData = {
    type: 'alert';
    data: NoticeData;
} | {
    type: 'notification';
    data: NotificationData;
} | {
    type: string;
    data: any;
};
import type { Request as ExpressRequest } from 'express';
declare global {
    namespace Express {
    }
}
export interface ExRequest extends ExpressRequest {
    auth: Express.Auth;
}
