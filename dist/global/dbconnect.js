"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const soft_delete_plugin_1 = require("./plugins/soft-delete.plugin");
const dbconnect = mongoose_1.MongooseModule.forRootAsync({
    imports: [],
    useFactory: (config) => {
        const connectionString = config.get('database.connectionString');
        const masterDBName = config.get('database.masterDBName');
        return {
            uri: connectionString,
            dbName: masterDBName,
            connectionFactory: (connection) => {
                connection.plugin(soft_delete_plugin_1.softDeletePlugin);
                return connection;
            },
        };
    },
    inject: [config_1.ConfigService],
});
exports.default = dbconnect;
//# sourceMappingURL=dbconnect.js.map