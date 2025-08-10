"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ApiAcceptedResponse;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
function ApiAcceptedResponse(option) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiAcceptedResponse)(option), (0, common_1.HttpCode)(common_1.HttpStatus.ACCEPTED));
}
//# sourceMappingURL=api-accepted.decorator.js.map