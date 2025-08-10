"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserOptionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_user_options_dto_1 = require("../dto/create-user-options.dto");
class UpdateUserOptionDto extends (0, swagger_1.PartialType)(create_user_options_dto_1.CreateUserOptionDto) {
}
exports.UpdateUserOptionDto = UpdateUserOptionDto;
//# sourceMappingURL=update-user-options.dto.js.map