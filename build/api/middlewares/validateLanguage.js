"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLanguage = void 0;
const validateLanguage = (req, res, next) => {
    var _a;
    const lang = ((_a = req.headers["accept-language"]) === null || _a === void 0 ? void 0 : _a.toLowerCase()) || "en";
    res.locals.lang = ["ar", "en"].includes(lang) ? lang : "en";
    next();
};
exports.validateLanguage = validateLanguage;
//# sourceMappingURL=validateLanguage.js.map