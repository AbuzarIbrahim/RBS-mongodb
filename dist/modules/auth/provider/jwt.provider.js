"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const JwtProvider = jwt_1.JwtModule.registerAsync({
    global: true,
    imports: [],
    useFactory: (config) => {
        const secret = config.getOrThrow('jwt.secret');
        const expiresIn = config.getOrThrow('jwt.expiresIn');
        return {
            secret,
            signOptions: { expiresIn },
        };
    },
    inject: [config_1.ConfigService],
});
exports.default = JwtProvider;
//# sourceMappingURL=jwt.provider.js.map