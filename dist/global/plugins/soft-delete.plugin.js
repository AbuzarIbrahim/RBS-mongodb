"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.softDeletePlugin = softDeletePlugin;
const common_1 = require("@nestjs/common");
function softDeletePlugin(schema) {
    schema.add({ deletedAt: { type: Date, default: null } });
    schema.methods.softDelete = function () {
        this.deletedAt = new Date();
        return this.save();
    };
    schema.statics.softDelete = function (filter) {
        return this.findOne(filter).then((doc) => {
            if (doc) {
                return doc.softDelete();
            }
            return null;
        });
    };
    schema.statics.softDeleteMany = async function (filter) {
        const { modifiedCount, ...rest } = await this.updateMany(filter, {
            deletedAt: new Date(),
        });
        return {
            ...rest,
            deletedCount: modifiedCount,
        };
    };
    schema.pre('find', function () {
        this.where({ deletedAt: null });
        this.sort({ _id: 1 });
    });
    schema.pre('findOne', function () {
        this.where({ deletedAt: null });
    });
    schema.pre('updateMany', function () {
        this.where({ deletedAt: null });
    });
    schema.pre('countDocuments', function () {
        this.where({ deletedAt: null });
    });
    common_1.Logger.log('Pligin initialized', 'SoftDeletePlugin');
}
//# sourceMappingURL=soft-delete.plugin.js.map