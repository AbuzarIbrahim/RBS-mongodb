import { ApiResponseOptions } from '@nestjs/swagger';
export default function ApiAcceptedResponse(option: ApiResponseOptions): <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
