"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ApiGetResponse;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const paginated_dto_1 = require("../dto/paginated.dto");
function ApiGetResponse(options) {
    const { schema, ...rest } = options;
    const newSchema = {
        allOf: [
            {
                $ref: (0, swagger_1.getSchemaPath)(paginated_dto_1.PaginatedDto),
            },
            {
                properties: {
                    records: {
                        type: 'array',
                        items: { $ref: schema },
                    },
                },
            },
        ],
    };
    const newOptions = {
        ...rest,
        schema: newSchema,
    };
    return (0, common_1.applyDecorators)((0, swagger_1.ApiExtraModels)(paginated_dto_1.PaginatedDto), (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
    }), (0, swagger_1.ApiQuery)({
        name: 'limit',
        required: false,
        type: Number,
    }), (0, swagger_1.ApiQuery)({
        name: 'sort',
        required: false,
        type: String,
    }), (0, swagger_1.ApiQuery)({
        name: 'order',
        required: false,
        type: String,
    }), (0, swagger_1.ApiQuery)({
        name: 'populate',
        required: false,
        type: String,
    }), (0, swagger_1.ApiOkResponse)(newOptions));
}
//# sourceMappingURL=api-get.decorator.js.map