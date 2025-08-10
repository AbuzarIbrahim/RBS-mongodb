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
exports.AlsService = void 0;
const common_1 = require("@nestjs/common");
const async_hooks_1 = require("async_hooks");
let AlsService = class AlsService extends async_hooks_1.AsyncLocalStorage {
    constructor() {
        super();
    }
    get auth() {
        const store = this.getStore();
        if (!store) {
            throw new Error('No auth store found');
        }
        return store;
    }
    get currentUser() {
        const user = this.auth?.user;
        if (!user) {
            throw new Error('No user found in auth store');
        }
        return user;
    }
};
exports.AlsService = AlsService;
exports.AlsService = AlsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AlsService);
//# sourceMappingURL=als.service.js.map