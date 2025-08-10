import { ApiResponseSchemaHost } from '@nestjs/swagger';
export default function ApiGetResponse(options: Omit<ApiResponseSchemaHost, 'schema'> & {
    schema: string;
}): <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
