"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateEmployeeId = void 0;
const generateEmployeeId = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};
exports.generateEmployeeId = generateEmployeeId;
//# sourceMappingURL=generate-employee-id.helper.js.map