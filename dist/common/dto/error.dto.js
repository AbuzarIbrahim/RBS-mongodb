"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForbiddenExceptionDto = exports.NotFoundDto = exports.ErrorDto = exports.UnauthDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class UnauthDto {
    message;
    statusCode;
}
exports.UnauthDto = UnauthDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Unauthorized',
        readOnly: true,
    }),
    __metadata("design:type", String)
], UnauthDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 401,
        readOnly: true,
    }),
    __metadata("design:type", Number)
], UnauthDto.prototype, "statusCode", void 0);
class ErrorDto {
    message;
    statusCode;
}
exports.ErrorDto = ErrorDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Internal Server Error',
        readOnly: true,
    }),
    __metadata("design:type", String)
], ErrorDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 500,
        readOnly: true,
    }),
    __metadata("design:type", Number)
], ErrorDto.prototype, "statusCode", void 0);
class NotFoundDto {
    message;
    statusCode;
}
exports.NotFoundDto = NotFoundDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Not Found',
        readOnly: true,
    }),
    __metadata("design:type", String)
], NotFoundDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 404,
        readOnly: true,
    }),
    __metadata("design:type", Number)
], NotFoundDto.prototype, "statusCode", void 0);
class ForbiddenExceptionDto {
    message;
    error;
    statusCode;
}
exports.ForbiddenExceptionDto = ForbiddenExceptionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        readOnly: true,
    }),
    __metadata("design:type", String)
], ForbiddenExceptionDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Forbidden',
        readOnly: true,
    }),
    __metadata("design:type", String)
], ForbiddenExceptionDto.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 403,
        readOnly: true,
    }),
    __metadata("design:type", Number)
], ForbiddenExceptionDto.prototype, "statusCode", void 0);
//# sourceMappingURL=error.dto.js.map