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
exports.RoleService = void 0;
const common_1 = require("@nestjs/common");
const als_service_1 = require("../als/als.service");
const mongoose_1 = require("mongoose");
const role_schema_1 = require("./role.schema");
const mongoose_2 = require("@nestjs/mongoose");
let RoleService = class RoleService {
    alsService;
    roleModel;
    constructor(alsService) {
        this.alsService = alsService;
    }
    async create(createRoleDto) {
        const newRole = await this.roleModel.create(createRoleDto);
        return newRole.save();
    }
    async findByRoleName(name) {
        name = name.toLowerCase();
        const role = await this.roleModel.findOne({ name });
        if (!role) {
            throw new common_1.NotFoundException(`Role with type ${name} not found`);
        }
        return role;
    }
};
exports.RoleService = RoleService;
__decorate([
    (0, mongoose_2.InjectModel)(role_schema_1.Role.name),
    __metadata("design:type", mongoose_1.Model)
], RoleService.prototype, "roleModel", void 0);
exports.RoleService = RoleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [als_service_1.AlsService])
], RoleService);
//# sourceMappingURL=role.service.js.map