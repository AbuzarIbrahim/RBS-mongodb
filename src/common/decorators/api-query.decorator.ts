import { applyDecorators, Type } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';

export function ApiGetDecorator<T>(
  entity: Type<T>,
  summary = 'Get records with pagination, sorting, and search',
) {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiResponse({
      status: 200,
      description: 'Successfully retrieved records',
      type: entity,
      isArray: true,
    }),
    ApiResponse({
      status: 404,
      description: 'No records found',
    }),
    ApiResponse({ status: 500, description: 'Internal server error' }),
    ApiQuery({
      name: 'page',
      required: false,
      type: Number,
      example: 1,
      description: 'Page number for pagination',
    }),
    ApiQuery({
      name: 'limit',
      required: false,
      type: Number,
      example: 10,
      description: 'Number of records per page',
    }),
    ApiQuery({
      name: 'select',
      required: false,
      type: String,
      description: 'Comma separated fields to select',
    }),
    ApiQuery({
      name: 'searchField',
      required: false,
      type: String,
      description: 'Field to search by',
    }),
    ApiQuery({
      name: 'searchValue',
      required: false,
      type: String,
      description: 'Value to search for',
    }),
    ApiQuery({
      name: 'orderBy',
      required: false,
      type: String,
      default: 'created',
      description: 'Field to order by',
    }),
    ApiQuery({
      name: 'order',
      required: false,
      type: String,
      example: 'DESC',
      description: 'Sort order (ASC or DESC)',
    }),
    ApiQuery({
      name: 'relations',
      required: false,
      type: String,
      description: ' Comma Seperated Relations to include in the query',
    }),
  );
}
