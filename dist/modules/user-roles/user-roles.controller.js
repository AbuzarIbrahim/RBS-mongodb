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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRolesController = void 0;
const common_1 = require("@nestjs/common");
const user_roles_service_1 = require("./user-roles.service");
const create_user_role_dto_1 = require("./dto/create-user-role.dto");
const swagger_1 = require("@nestjs/swagger");
const user_roles_schema_1 = require("./user-roles.schema");
let UserRolesController = class UserRolesController {
    userRoleService;
    constructor(userRoleService) {
        this.userRoleService = userRoleService;
    }
    async create(createUserRoleDto) {
        return this.userRoleService.create(createUserRoleDto);
    }
};
exports.UserRolesController = UserRolesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new user role' }),
    (0, swagger_1.ApiBody)({ type: create_user_role_dto_1.CreateUserRoleDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'User role created',
        type: user_roles_schema_1.UserRole,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_role_dto_1.CreateUserRoleDto]),
    __metadata("design:returntype", Promise)
], UserRolesController.prototype, "create", null);
exports.UserRolesController = UserRolesController = __decorate([
    (0, swagger_1.ApiTags)('user-roles'),
    (0, common_1.Controller)('user-roles'),
    __metadata("design:paramtypes", [user_roles_service_1.UserRoleService])
], UserRolesController);
//# sourceMappingURL=user-roles.controller.js.map