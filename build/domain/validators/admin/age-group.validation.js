"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAgeGroupCombination = validateAgeGroupCombination;
const age_group_enum_1 = require("@/domain/enums/age-group.enum");
function validateAgeGroupCombination(ageGroups) {
    // If there's only one age group, it's always valid
    if (ageGroups.length <= 1)
        return true;
    // Check if THREE_TO_FIVE is included with other age groups
    const hasThreeToFive = ageGroups.includes(age_group_enum_1.AgeGroup.THREE_TO_FIVE);
    // If THREE_TO_FIVE is included, it can't be combined with others
    if (hasThreeToFive && ageGroups.length > 1) {
        return false;
    }
    // The only valid combination is SIX_TO_EIGHT and NINE_TO_TWELVE
    return ageGroups.every((group) => group === age_group_enum_1.AgeGroup.SIX_TO_EIGHT || group === age_group_enum_1.AgeGroup.NINE_TO_TWELVE);
}
//# sourceMappingURL=age-group.validation.js.map