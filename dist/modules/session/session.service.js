"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const session_schema_1 = require("./session.schema");
let SessionService = class SessionService {
    sessionModel;
    constructor(sessionModel) {
        this.sessionModel = sessionModel;
    }
    async create(createSessionDto) {
        const session = await this.sessionModel.create(createSessionDto);
        return session.save();
    }
    async getValidSessions(userId, page, limit) {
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
    async validateSession(id) {
        return await this.sessionModel.findById(id).exec();
    }
    async invalidateSession(id) {
        return await this.sessionModel.findByIdAndDelete(id).exec();
    }
};
exports.SessionService = SessionService;
exports.SessionService = SessionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(session_schema_1.Session.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], SessionService);
//# sourceMappingURL=session.service.js.map