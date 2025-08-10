import { Model } from 'mongoose';
import { CreateSessionDto } from './dto/create-session.dto';
import { SessionDocument } from './session.schema';
export declare class SessionService {
    private sessionModel;
    constructor(sessionModel: Model<SessionDocument>);
    create(createSessionDto: CreateSessionDto): Promise<SessionDocument>;
    getValidSessions(userId: string, page: number, limit: number): Promise<{
        count: number;
        page: number;
        totalCount: number;
        totalPages: number;
        results: SessionDocument[];
    }>;
    validateSession(id: string): Promise<SessionDocument | null>;
    invalidateSession(id: string): Promise<SessionDocument | null>;
}
