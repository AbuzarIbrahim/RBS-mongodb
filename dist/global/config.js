"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getEnv(name) {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Required environment variable ${name} is not set`);
    }
    return value;
}
const config = () => {
    return {
        server: {
            port: parseInt(process.env.PORT || '3001', 10),
        },
        database: {
            connectionString: getEnv('DATABASE_URI'),
            masterDBName: getEnv('MASTER_DB_NAME'),
        },
        jwt: {
            secret: getEnv('JWT_SECRET'),
            expiresIn: getEnv('JWT_EXPIRES_IN'),
        },
    };
};
exports.default = config;
//# sourceMappingURL=config.js.map