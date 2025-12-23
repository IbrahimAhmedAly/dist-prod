"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const module_alias_1 = require("module-alias");
const path_1 = __importDefault(require("path"));
const baseDir = path_1.default.resolve(__dirname);
(0, module_alias_1.addAliases)({
    "@": baseDir,
    "@api": path_1.default.join(baseDir, "api"),
    "@domain": path_1.default.join(baseDir, "domain"),
    "@infrastructure": path_1.default.join(baseDir, "infrastructure"),
    "@utils": path_1.default.join(baseDir, "utils"),
});
//# sourceMappingURL=register.js.map