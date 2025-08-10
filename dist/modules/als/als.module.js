"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlsModule = void 0;
const common_1 = require("@nestjs/common");
const als_service_1 = require("./als.service");
let AlsModule = class AlsModule {
};
exports.AlsModule = AlsModule;
exports.AlsModule = AlsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [als_service_1.AlsService],
        exports: [als_service_1.AlsService],
    })
], AlsModule);
//# sourceMappingURL=als.module.js.map