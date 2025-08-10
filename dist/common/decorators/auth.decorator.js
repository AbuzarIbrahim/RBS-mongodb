"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Auth;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const authgaurd_1 = require("../../modules/auth/authgaurd");
function Auth() {
    return (0, common_1.applyDecorators)((0, common_1.UseGuards)(authgaurd_1.AuthGuard), (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Unauthorized',
        schema: {
            type: 'object',
            properties: {
                message: { type: 'string', example: 'Unauthorized' },
                statusCode: { type: 'number', example: 401 },
            },
        },
    }), (0, swagger_1.ApiForbiddenResponse)({
        description: 'Forbidden',
        schema: {
            type: 'object',
            properties: {
                message: { type: 'string', example: 'Forbidden' },
                statusCode: { type: 'number', example: 403 },
            },
        },
    }), (0, swagger_1.ApiBearerAuth)());
}
//# sourceMappingURL=auth.decorator.js.map