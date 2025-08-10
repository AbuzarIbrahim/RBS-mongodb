"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventNames = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
var EventNames;
(function (EventNames) {
})(EventNames || (exports.EventNames = EventNames = {}));
const EventEmitterProvider = event_emitter_1.EventEmitterModule.forRoot({
    wildcard: false,
    delimiter: '.',
    newListener: false,
    removeListener: false,
    maxListeners: 10,
    verboseMemoryLeak: false,
    ignoreErrors: false,
});
exports.default = EventEmitterProvider;
//# sourceMappingURL=event-emitter.provider.js.map