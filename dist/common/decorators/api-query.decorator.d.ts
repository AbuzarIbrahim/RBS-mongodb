import { Type } from '@nestjs/common';
export declare function ApiGetDecorator<T>(entity: Type<T>, summary?: string): <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
