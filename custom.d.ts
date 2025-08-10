import type { UserDocument } from './src/modules/user/user.schema';

declare global {
  namespace Express {
    type User = UserDocument & Required<{ id: number }>;

    type Auth =
      | {
          isAuthenticated: boolean;
          user?: User;
          sub?: number;
          ip?: string;
          userAgent?: string;
        }
      | {
          isAuthenticated: true;
          user: User;
          sub: number;
          ip: string;
          userAgent: string;
        };
  }
}
declare module 'http' {
  interface IncomingMessage {
    auth: Express.Auth; // Add your custom property here
    companyDb: string;
  }
}

declare module 'mongoose' {
  interface Connection {
    currentUser?: UserEntity;
  }
}

export {};
