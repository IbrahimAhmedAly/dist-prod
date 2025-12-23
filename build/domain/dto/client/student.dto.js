"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PickupMethod = exports.IssueStatus = void 0;
// Enum for medical issues
var IssueStatus;
(function (IssueStatus) {
    IssueStatus["HAS_ISSUE"] = "HAS_ISSUE";
    IssueStatus["NO_ISSUE"] = "NO_ISSUE";
    IssueStatus["NOT_SPECIFIED"] = "NOT_SPECIFIED";
})(IssueStatus || (exports.IssueStatus = IssueStatus = {}));
var PickupMethod;
(function (PickupMethod) {
    PickupMethod["BY_SOMEONE_ELSE"] = "BY_SOMEONE_ELSE";
    PickupMethod["BY_HIMSELF"] = "BY_HIMSELF";
    PickupMethod["NOT_SPECIFIED"] = "NOT_SPECIFIED";
})(PickupMethod || (exports.PickupMethod = PickupMethod = {}));
//# sourceMappingURL=student.dto.js.map