"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Post;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
function Post(path) {
    return (0, common_1.applyDecorators)((0, common_1.Post)(path), (0, swagger_1.ApiBadRequestResponse)({
        description: 'Bad Request',
        schema: {
            type: 'object',
            properties: {
                statusCode: { type: 'number', example: 400 },
                message: { type: 'string', example: 'Bad Request' },
                error: { type: 'string', example: 'Bad Request' },
            },
        },
    }));
}
//# sourceMappingURL=post.decorator.js.map