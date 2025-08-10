"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiGetDecorator = ApiGetDecorator;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
function ApiGetDecorator(entity, summary = 'Get records with pagination, sorting, and search') {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiOperation)({ summary }), (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved records',
        type: entity,
        isArray: true,
    }), (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'No records found',
    }), (0, swagger_1.ApiResponse)({ status: 500, description: 'Internal server error' }), (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        example: 1,
        description: 'Page number for pagination',
    }), (0, swagger_1.ApiQuery)({
        name: 'limit',
        required: false,
        type: Number,
        example: 10,
        description: 'Number of records per page',
    }), (0, swagger_1.ApiQuery)({
        name: 'select',
        required: false,
        type: String,
        description: 'Comma separated fields to select',
    }), (0, swagger_1.ApiQuery)({
        name: 'searchField',
        required: false,
        type: String,
        description: 'Field to search by',
    }), (0, swagger_1.ApiQuery)({
        name: 'searchValue',
        required: false,
        type: String,
        description: 'Value to search for',
    }), (0, swagger_1.ApiQuery)({
        name: 'orderBy',
        required: false,
        type: String,
        default: 'created',
        description: 'Field to order by',
    }), (0, swagger_1.ApiQuery)({
        name: 'order',
        required: false,
        type: String,
        example: 'DESC',
        description: 'Sort order (ASC or DESC)',
    }), (0, swagger_1.ApiQuery)({
        name: 'relations',
        required: false,
        type: String,
        description: ' Comma Seperated Relations to include in the query',
    }));
}
//# sourceMappingURL=api-query.decorator.js.map