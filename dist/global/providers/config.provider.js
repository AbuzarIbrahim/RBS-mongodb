"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigProvider = void 0;
const config_1 = require("@nestjs/config");
const config_2 = require("../config");
exports.ConfigProvider = config_1.ConfigModule.forRoot({
    isGlobal: true,
    cache: true,
    envFilePath: ['.env.local', '.env'],
    load: [config_2.default],
});
//# sourceMappingURL=config.provider.js.map