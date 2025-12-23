"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntertainmentProgramMapper = void 0;
class EntertainmentProgramMapper {
    static toListItemDto(program) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        const result = {
            id: program.id,
            name: program.name,
            ageGroup: program === null || program === void 0 ? void 0 : program.ageGroup,
            ageGroupSettingId: program.ageGroupSettingId,
            ageGroupSetting: program.ageGroupSetting
                ? {
                    id: program.ageGroupSetting.id,
                    fromAge: program.ageGroupSetting.fromAge,
                    toAge: program.ageGroupSetting.toAge,
                    acceptedYears: program.ageGroupSetting.acceptedYears,
                    isActive: program.ageGroupSetting.isActive,
                }
                : undefined,
            illustration: program.illustration,
            image: program.image,
            branch: {
                id: ((_a = program.branch) === null || _a === void 0 ? void 0 : _a.id) || program.branchId,
                name: ((_b = program.branch) === null || _b === void 0 ? void 0 : _b.name) || "",
            },
            hall: {
                id: ((_c = program.hall) === null || _c === void 0 ? void 0 : _c.id) || program.hallId,
                name: ((_d = program.hall) === null || _d === void 0 ? void 0 : _d.name) || "",
                hallNo: ((_e = program.hall) === null || _e === void 0 ? void 0 : _e.hallNo) || "",
                classes: ((_g = (_f = program.hall) === null || _f === void 0 ? void 0 : _f.hallClasses) === null || _g === void 0 ? void 0 : _g.map((c) => ({
                    id: c.id,
                    classNumber: c.classNumber,
                    timeFrom: c.timeFrom,
                    timeTo: c.timeTo,
                }))) || [],
            },
            startDate: program.startDate,
            endDate: program.endDate,
            isActive: program.isActive,
            dayPrice: (_h = program.dayPrice) === null || _h === void 0 ? void 0 : _h.toString(),
            weekPrice: (_j = program.weekPrice) === null || _j === void 0 ? void 0 : _j.toString(),
            monthPrice: (_k = program.monthPrice) === null || _k === void 0 ? void 0 : _k.toString(),
            programGroups: ((_l = program.programGroups) === null || _l === void 0 ? void 0 : _l.map((group) => ({
                id: group.id,
                name: group.name,
                days: group.days,
            }))) || [],
            createdAt: program.createdAt,
        };
        if (program.translations && program.translations.length > 0) {
            result.translations = program.translations.map((t) => ({
                languageId: t.languageId,
                name: t.name,
            }));
        }
        return result;
    }
    static toDetailDto(program) {
        return this.toListItemDto(program);
    }
    static toListDtoArray(programs) {
        return programs.map((program) => this.toListItemDto(program));
    }
}
exports.EntertainmentProgramMapper = EntertainmentProgramMapper;
//# sourceMappingURL=entertainment-program.mapper.js.map