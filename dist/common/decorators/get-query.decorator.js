"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetQuery = void 0;
const common_1 = require("@nestjs/common");
exports.GetQuery = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const { page, limit, sort, order, populate, ...rest } = request.query;
    return {
        page: Number(page) || 1,
        limit: Number(limit) || 10,
        sort: sort || 'createdAt',
        order: order === 'asc' ? 1 : -1,
        populate: populate || '',
        ...rest,
    };
});
//# sourceMappingURL=get-query.decorator.js.map