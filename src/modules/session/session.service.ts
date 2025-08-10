import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSessionDto } from './dto/create-session.dto';
import { Session, SessionDocument } from './session.schema';

@Injectable()
export class SessionService {
  constructor(
    @InjectModel(Session.name) private sessionModel: Model<SessionDocument>,
  ) {}

  async create(createSessionDto: CreateSessionDto): Promise<SessionDocument> {
    const session = await this.sessionModel.create(createSessionDto);

    return session.save();
  }

  async getValidSessions(
    userId: string,
    page: number,
    limit: number,
  ): Promise<{
    count: number;
    page: number;
    totalCount: number;
    totalPages: number;
    results: SessionDocument[];
  }> {
    const query = { userId: Number(userId) };
    const result = await this.sessionModel
      .find(query)
      .sort({ created: -1 })
      .skip(page * limit)
      .limit(limit)
      .exec();

    const totalCount = await this.sessionModel.countDocuments(query);

    return {
      count: result.length,
      page,
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
      results: result,
    };
  }

  async validateSession(id: string): Promise<SessionDocument | null> {
    return await this.sessionModel.findById(id).exec();
  }

  async invalidateSession(id: string): Promise<SessionDocument | null> {
    return await this.sessionModel.findByIdAndDelete(id).exec();
  }
}
