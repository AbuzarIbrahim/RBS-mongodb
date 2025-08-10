// import { applyDecorators } from '@nestjs/common';
// import { Exclude as CTExclude, ExcludeOptions } from 'class-transformer';
// import { Storage } from '../../modules/permission/permissions.storage';

// export default function Exclude(
//   options?: ExcludeOptions,
// ): PropertyDecorator & ClassDecorator {
//   return applyDecorators(
//     CTExclude(options),
//     (target: new () => void, propertyName: string) => {
//       Storage.addExcludeMetadata({
//         target: target.constructor,
//         propertyName: propertyName,
//         options,
//       });
//     },
//   );
// }
