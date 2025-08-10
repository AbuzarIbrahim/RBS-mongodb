"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_provider_1 = require("./global/providers/config.provider");
const dbconnect_1 = require("./global/dbconnect");
const session_module_1 = require("./modules/session/session.module");
const user_module_1 = require("./modules/user/user.module");
const user_options_module_1 = require("./modules/user-options/user-options.module");
const role_module_1 = require("./modules/role/role.module");
const user_roles_module_1 = require("./modules/user-roles/user-roles.module");
const auth_module_1 = require("./modules/auth/auth.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_provider_1.ConfigProvider,
            dbconnect_1.default,
            session_module_1.SessionModule,
            user_module_1.UserModule,
            user_options_module_1.UserOptionsModule,
            role_module_1.RoleModule,
            user_roles_module_1.UserRoleModule,
            auth_module_1.AuthModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map