"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgramMapper = void 0;
class ProgramMapper {
    static toListItemDto(program) {
        return {
            id: program.id,
            name: program.name,
            type: program.type,
            grade: program.grade,
            subjects: program.subjects.map((subject) => {
                var _a, _b;
                return ({
                    id: ((_a = subject.subject) === null || _a === void 0 ? void 0 : _a.id) || subject.subjectId,
                    name: ((_b = subject.subject) === null || _b === void 0 ? void 0 : _b.name) || "",
                });
            }),
        };
    }
    static toDetailDto(program) {
        return {
            id: program.id,
            name: program.name,
            type: program.type,
            educationType: program.educationType,
            grade: program.grade,
            startDate: program.startDate,
            endDate: program.endDate,
            programType: program.programType,
            classification: program.classification,
            branchId: program.branchId,
            branch: program.branch
                ? {
                    id: program.branch.id,
                    name: program.branch.name,
                }
                : undefined,
            hallId: program.hallId,
            hall: program.hall
                ? {
                    id: program.hall.id,
                    name: program.hall.name,
                }
                : undefined,
            lessonsPerWeek: program.lessonsPerWeek,
            classDuration: program.classDuration,
            programImage: program.programImage,
            subjects: program.subjects.map((subject) => {
                var _a, _b;
                return ({
                    id: subject.id,
                    subjectId: subject.subjectId,
                    subject: {
                        id: ((_a = subject.subject) === null || _a === void 0 ? void 0 : _a.id) || subject.subjectId,
                        name: ((_b = subject.subject) === null || _b === void 0 ? void 0 : _b.name) || "",
                    },
                    grade: subject.grade,
                    price: subject.price,
                });
            }),
        };
    }
    static toProgramSubjectListDto(programSubject, lang = "en") {
        var _a, _b;
        // Ensure subject exists
        if (!programSubject || !programSubject.subject) {
            console.error("Missing subject data in programSubject", programSubject);
            return {
                id: (programSubject === null || programSubject === void 0 ? void 0 : programSubject.id) || "",
                programId: (programSubject === null || programSubject === void 0 ? void 0 : programSubject.programId) || "",
                programName: ((_a = programSubject === null || programSubject === void 0 ? void 0 : programSubject.program) === null || _a === void 0 ? void 0 : _a.name) || "",
                subjectId: (programSubject === null || programSubject === void 0 ? void 0 : programSubject.subjectId) || "",
                subjectName: "Unknown Subject",
                grade: programSubject === null || programSubject === void 0 ? void 0 : programSubject.grade,
                price: Number((programSubject === null || programSubject === void 0 ? void 0 : programSubject.price) || 0),
            };
        }
        // Get the subject name, checking for translation
        let subjectName = programSubject.subject.name;
        if (lang !== "en" && programSubject.subject.SubjectTranslation) {
            // Check if SubjectTranslation is an array or a single object
            const translations = Array.isArray(programSubject.subject.SubjectTranslation)
                ? programSubject.subject.SubjectTranslation
                : [programSubject.subject.SubjectTranslation];
            // Find translation for the requested language
            const translation = translations.find((t) => t && t.language === lang);
            if (translation && translation.name) {
                subjectName = translation.name;
            }
        }
        return {
            id: programSubject.id,
            programId: programSubject.programId,
            programName: ((_b = programSubject.program) === null || _b === void 0 ? void 0 : _b.name) || "",
            subjectId: programSubject.subjectId,
            subjectName: subjectName,
            grade: programSubject.grade,
            price: Number(programSubject.price),
        };
    }
    static toListDtoArray(programs) {
        return programs.map((program) => this.toListItemDto(program));
    }
    static toDetailDtoArray(programs) {
        return programs.map((program) => this.toDetailDto(program));
    }
    static toProgramSubjectListDtoArray(programSubjects, lang = "en") {
        return programSubjects.map((ps) => this.toProgramSubjectListDto(ps, lang));
    }
}
exports.ProgramMapper = ProgramMapper;
//# sourceMappingURL=program.mapper.js.map