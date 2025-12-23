"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateNoEnglishTranslations = validateNoEnglishTranslations;
exports.hasNoEnglishTranslations = hasNoEnglishTranslations;
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
// This function is for direct validation (throws error)
function validateNoEnglishTranslations(translations) {
    if (!translations)
        return;
    for (const translation of translations) {
        if (translation.languageId === "en") {
            throw ApplicationError_1.ApplicationError.BadRequest("please provide right languageId for translation");
        }
    }
}
// This function is for Zod refinement (returns boolean)
function hasNoEnglishTranslations(translations) {
    if (!translations)
        return true;
    for (const translation of translations) {
        if (translation.languageId === "en") {
            return false;
        }
    }
    return true;
}
//# sourceMappingURL=translationValidators.js.map