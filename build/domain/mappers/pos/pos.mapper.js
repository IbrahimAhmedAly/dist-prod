"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POSMapper = void 0;
class POSMapper {
    static toListItemDto(entity, lang = "en") {
        var _a;
        // Get display name based on requested language
        const displayName = this.getLocalizedName(entity, lang);
        return {
            id: entity.id,
            name: displayName, // Use localized name as the primary name
            email: entity.email,
            branchName: ((_a = entity.branch) === null || _a === void 0 ? void 0 : _a.name) || "",
            imageUrl: entity.imageUrl || "",
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            // Translations excluded from list response
        };
    }
    static toListItemDtoArray(entities, lang = "en") {
        return entities.map((entity) => this.toListItemDto(entity, lang));
    }
    static toDetailDto(entity, lang = "en") {
        var _a, _b, _c;
        // Get display name based on requested language
        const displayName = this.getLocalizedName(entity, lang);
        // Map translations - use empty array as fallback to ensure we never return undefined
        const translations = ((_a = entity.translations) === null || _a === void 0 ? void 0 : _a.map((t) => ({
            languageId: t.languageId,
            name: t.name,
        }))) || [];
        return {
            id: entity.id,
            name: displayName, // Use localized name as the primary name
            email: entity.email,
            phoneNumber: entity.phoneNumber,
            branchId: entity.branchId,
            imageUrl: entity.imageUrl || "",
            numberOfEmployees: entity.numberOfEmployees,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            translations: translations, // Now guaranteed to be an array
            branch: {
                id: ((_b = entity.branch) === null || _b === void 0 ? void 0 : _b.id) || "",
                name: ((_c = entity.branch) === null || _c === void 0 ? void 0 : _c.name) || "",
            },
            employees: (entity.employees || []).map((employee) => {
                var _a;
                return ({
                    id: employee.id,
                    employeeId: employee.employeeId,
                    name: ((_a = employee.employee) === null || _a === void 0 ? void 0 : _a.name) || "",
                    username: employee.username,
                    password: employee.password,
                });
            }),
        };
    }
    /**
     * Maps a POS entity to a POSEmployeesListDto
     * @param entity The POS entity with employees
     * @param lang The language code for localization
     * @returns POSEmployeesListDto with the POS details and employees
     */
    static toEmployeesListDto(entity, lang = "en") {
        // Get localized name
        const posName = this.getLocalizedName(entity, lang);
        return {
            posId: entity.id,
            posName: posName,
            employees: (entity.employees || []).map((employee) => {
                var _a;
                return ({
                    id: employee.id,
                    employeeId: employee.employeeId,
                    name: ((_a = employee.employee) === null || _a === void 0 ? void 0 : _a.name) || "",
                });
            }),
        };
    }
    /**
     * Gets the localized name in the requested language
     *
     * @param entity The POS entity
     * @param lang The preferred language code
     * @returns The name in the requested language if available, or the default name
     */
    static getLocalizedName(entity, lang) {
        var _a;
        if (lang === "en" || !((_a = entity.translations) === null || _a === void 0 ? void 0 : _a.length)) {
            return entity.name;
        }
        // Find the translation for the requested language
        const translation = entity.translations.find((t) => t.languageId === lang);
        return (translation === null || translation === void 0 ? void 0 : translation.name) || entity.name;
    }
}
exports.POSMapper = POSMapper;
//# sourceMappingURL=pos.mapper.js.map