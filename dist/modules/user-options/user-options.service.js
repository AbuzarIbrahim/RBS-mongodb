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
exports.UserOptionsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_service_1 = require("../user/user.service");
const user_options_schema_1 = require("./user-options.schema");
let UserOptionsService = class UserOptionsService {
    userService;
    userOptionModel;
    constructor(userService, userOptionModel) {
        this.userService = userService;
        this.userOptionModel = userOptionModel;
    }
    async create(createUserOptionDto) {
        const user = await this.userService.findById(createUserOptionDto.userId);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const userOption = new this.userOptionModel(createUserOptionDto);
        return await userOption.save();
    }
    async findAll(user, id) {
        if (user.type !== 'admin') {
            throw new common_1.UnauthorizedException('You are not authorized to access this resource');
        }
        if (id !== undefined) {
            const findUserOptions = await this.userOptionModel
                .find({
                userId: id,
            })
                .populate('userId');
            if (!findUserOptions.length) {
                throw new common_1.NotFoundException('UserOptions not found');
            }
            return findUserOptions;
        }
        const usersOptions = await this.userOptionModel.find().populate('userId');
        return usersOptions;
    }
    async findOne(user) {
        const result = await this.userOptionModel.findOne({
            userId: user.id,
        });
        if (!result) {
            throw new common_1.BadRequestException('No user Option found for user Id ' + user.id);
        }
        return result;
    }
    update(id, updateUserOptionDto) {
        return this.userOptionModel.findByIdAndUpdate(id, updateUserOptionDto, {
            new: true,
        });
    }
    remove(id) {
        return this.userOptionModel.findByIdAndDelete(id);
    }
};
exports.UserOptionsService = UserOptionsService;
exports.UserOptionsService = UserOptionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, mongoose_1.InjectModel)(user_options_schema_1.UserOptions.name)),
    __metadata("design:paramtypes", [user_service_1.UserService,
        mongoose_2.Model])
], UserOptionsService);
//# sourceMappingURL=user-options.service.js.map