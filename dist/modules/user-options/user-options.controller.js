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
exports.UserOptionsController = void 0;
const common_1 = require("@nestjs/common");
const user_options_service_1 = require("./user-options.service");
const create_user_options_dto_1 = require("./dto/create-user-options.dto");
const update_user_options_dto_1 = require("./dto/update-user-options.dto");
const swagger_1 = require("@nestjs/swagger");
let UserOptionsController = class UserOptionsController {
    userOptionsService;
    constructor(userOptionsService) {
        this.userOptionsService = userOptionsService;
    }
    create(createUserOptionDto) {
        return this.userOptionsService.create(createUserOptionDto);
    }
    findMe(req) {
        const user = req.auth?.user;
        if (!user) {
            throw new common_1.UnauthorizedException('User not authenticated');
        }
        return this.userOptionsService.findOne(user);
    }
    findOne(req, id) {
        const user = req.auth?.user;
        if (!user) {
            throw new common_1.UnauthorizedException('User not authenticated');
        }
        return this.userOptionsService.findAll(user, id);
    }
    update(id, updateUserOptionDto) {
        return this.userOptionsService.update(+id, updateUserOptionDto);
    }
    remove(id) {
        return this.userOptionsService.remove(+id);
    }
};
exports.UserOptionsController = UserOptionsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create user options',
        description: 'Creates new user-specific options and preferences. These can include UI preferences, notification settings, and other customizable user settings.',
    }),
    (0, swagger_1.ApiCreatedResponse)({ type: create_user_options_dto_1.CreateUserOptionDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_options_dto_1.CreateUserOptionDto]),
    __metadata("design:returntype", void 0)
], UserOptionsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('/me'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get current user options',
        description: 'Retrieves all options and preferences for the currently authenticated user. Returns personalized settings like UI preferences and notification configurations.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: create_user_options_dto_1.CreateUserOptionDto }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UserOptionsController.prototype, "findMe", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get user options by ID',
        description: "Retrieves all options and preferences for a specific user identified by their ID. Requires proper authorization to access other users' settings.",
    }),
    (0, swagger_1.ApiQuery)({ name: 'userId', required: false, type: Number }),
    (0, swagger_1.ApiOkResponse)({ type: [create_user_options_dto_1.CreateUserOptionDto] }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], UserOptionsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Update user options',
        description: "Updates existing user options and preferences. Can modify multiple settings at once. Changes are immediately reflected in the user's experience.",
    }),
    (0, swagger_1.ApiOkResponse)({ type: update_user_options_dto_1.UpdateUserOptionDto }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_options_dto_1.UpdateUserOptionDto]),
    __metadata("design:returntype", void 0)
], UserOptionsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Delete user options',
        description: 'Removes specific user options, reverting them to system defaults. This operation cannot be undone. Use with caution.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'User options successfully deleted',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserOptionsController.prototype, "remove", null);
exports.UserOptionsController = UserOptionsController = __decorate([
    (0, common_1.Controller)('user-options'),
    (0, swagger_1.ApiTags)('User Options'),
    __metadata("design:paramtypes", [user_options_service_1.UserOptionsService])
], UserOptionsController);
//# sourceMappingURL=user-options.controller.js.map