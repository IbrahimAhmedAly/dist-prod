"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntertainmentProgramController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const client_1 = require("@prisma/client");
const index_1 = require("@/infrastructure/database/index");
let EntertainmentProgramController = class EntertainmentProgramController {
    constructor(programService) {
        this.programService = programService;
        this.updateProgram = async (req, res) => {
            try {
                await this.programService.updateProgram(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.entertainmentPrograms.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentPrograms.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteProgram = async (req, res) => {
            try {
                await this.programService.deleteProgram(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.entertainmentPrograms.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentPrograms.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getProgramById = async (req, res) => {
            try {
                const program = await this.programService.getProgramById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, program, messages_1.messages.entertainmentPrograms.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentPrograms.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllPrograms = async (req, res) => {
            try {
                const result = await this.programService.getAllPrograms({
                    page: req.query.page ? Number(req.query.page) : undefined,
                    limit: req.query.limit ? Number(req.query.limit) : undefined,
                    search: req.query.search,
                    ageGroup: req.query.ageGroup,
                    branchId: req.query.branchId,
                    isActive: req.query.isActive === "true"
                        ? true
                        : req.query.isActive === "false"
                            ? false
                            : undefined,
                    languageId: req.query.languageId,
                    startDate: req.query.startDate
                        ? new Date(req.query.startDate)
                        : undefined,
                    endDate: req.query.endDate
                        ? new Date(req.query.endDate)
                        : undefined,
                });
                success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.entertainmentPrograms.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentPrograms.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        /**
         * Get break details for a specific program
         */
        this.getProgramBreakDetails = async (req, res) => {
            try {
                const { id: programId } = req.params;
                if (!programId) {
                    return res.status(400).json({
                        success: false,
                        message: "Program ID is required",
                    });
                }
                // Query only the break-related fields
                const programBreakDetails = await index_1.prismaService.prisma.entertainmentProgram.findUnique({
                    where: { id: programId },
                    select: {
                        id: true,
                        enableBreak: true,
                        breakAfterClass: true,
                        breakMinutes: true,
                    },
                });
                if (!programBreakDetails) {
                    return res.status(404).json({
                        success: false,
                        message: "Program not found",
                    });
                }
                return res.status(200).json({
                    success: true,
                    data: programBreakDetails,
                });
            }
            catch (error) {
                console.error("Error fetching program break details:", error);
                return res.status(500).json({
                    success: false,
                    message: "Error fetching program break details",
                    error: error.message,
                });
            }
        };
        // Define a new API endpoint to handle manual subject assignment
        this.assignSubjectToSlot = async (req, res) => {
            try {
                const { programId, subjectId, day, classNumbers, // We'll focus on a single class number for simplicity in swaps
                 } = req.body;
                // Validate input
                if (!programId ||
                    !subjectId ||
                    !day ||
                    !classNumbers ||
                    !classNumbers.length) {
                    return res.status(400).json({
                        success: false,
                        message: "Missing required fields: programId, subjectId, day, and classNumbers are required",
                    });
                }
                // For simplicity, let's handle one class number at a time for proper swapping
                const classNumber = classNumbers[0];
                // Ensure the program and subject exist and are compatible
                const hallSubject = await index_1.prismaService.prisma.programHallSubject.findFirst({
                    where: {
                        programId,
                        subjectId,
                    },
                });
                if (!hallSubject) {
                    return res.status(404).json({
                        success: false,
                        message: "Subject is not associated with this program",
                    });
                }
                // Begin transaction to ensure all updates happen atomically
                await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // Find all table days for the specified day across all tables in the program
                    const tableDays = await prisma.programTableDay.findMany({
                        where: {
                            day,
                            table: {
                                programId,
                            },
                        },
                        include: {
                            table: true,
                            cells: {
                                include: {
                                    hallClass: true,
                                    hallSubject: true,
                                },
                            },
                        },
                    });
                    console.log(`Found ${tableDays.length} table days to update for day: ${day}`);
                    // For each table day, perform the swap
                    for (const tableDay of tableDays) {
                        // 1. Find the cell where we want to place our subject (target cell)
                        const targetCell = tableDay.cells.find((cell) => cell.hallClass.classNumber === classNumber);
                        // 2. Find the cell where our subject currently exists (source cell)
                        const sourceCell = tableDay.cells.find((cell) => cell.hallSubject.subjectId === subjectId);
                        // Skip if either cell is not found
                        if (!targetCell) {
                            console.log(`No target cell found for table ${tableDay.table.tableCode}, day ${day}, class ${classNumber}`);
                            continue;
                        }
                        if (!sourceCell) {
                            console.log(`Subject not found in table ${tableDay.table.tableCode}, day ${day}`);
                            // In this case, we'll just update the target cell without swapping
                            await prisma.programTableCell.update({
                                where: { id: targetCell.id },
                                data: { hallSubjectId: hallSubject.id },
                            });
                            continue;
                        }
                        // 3. If the subject is already in the right place, do nothing
                        if (targetCell.id === sourceCell.id) {
                            console.log(`Subject already in correct position for table ${tableDay.table.tableCode}`);
                            continue;
                        }
                        // 4. Get the current subject in the target cell (to be swapped)
                        const targetSubjectId = targetCell.hallSubject.id;
                        // 5. Perform the swap
                        console.log(`Swapping subjects in table ${tableDay.table.tableCode}:`);
                        console.log(`- Moving subject ${subjectId} to class ${classNumber}`);
                        console.log(`- Moving subject from class ${classNumber} to original position of ${subjectId}`);
                        // Update the target cell to use our subject
                        await prisma.programTableCell.update({
                            where: { id: targetCell.id },
                            data: { hallSubjectId: hallSubject.id },
                        });
                        // Update the source cell to use the subject that was in the target cell
                        await prisma.programTableCell.update({
                            where: { id: sourceCell.id },
                            data: { hallSubjectId: targetSubjectId },
                        });
                    }
                });
                // Return success response
                return res.status(200).json({
                    success: true,
                    message: `Subject successfully swapped to slot ${classNumbers[0]} on ${day} across all tables`,
                });
            }
            catch (error) {
                console.error("Error swapping subjects:", error);
                return res.status(500).json({
                    success: false,
                    message: "Failed to swap subjects",
                    error: error.message,
                });
            }
        };
        this.createProgram = async (req, res) => {
            console.log("START: createProgram method called");
            console.time("Total program creation time");
            // Validate input
            const validationErrors = this.validateInput(req.body);
            if (validationErrors.length > 0) {
                console.error("Validation errors:", validationErrors);
                console.log("END: createProgram method - validation failed");
                return res.status(400).json({
                    success: false,
                    message: "Validation failed",
                    errors: validationErrors,
                });
            }
            console.log("Input validation successful");
            const { name, nameAr, ageGroup, ageGroupSettingId, gender, illustration, image, branchId, hallId, startDate, endDate, dayPrice, weekPrice, monthPrice, dayGroups, hallSubjects, programType = "single", // Default to 'single' if not provided
             } = req.body;
            console.log(`Processing program: ${name} (${nameAr}) with ${hallSubjects.length} hall-subject pairs, ${dayGroups.length} day groups, programType: ${programType}`);
            try {
                // Use Prisma transaction for atomicity
                await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    console.log("Starting database transaction");
                    console.log("Creating entertainment program...");
                    // 1. Create the program - Store programType in the name field or another existing field
                    // For example, append it to the name with a delimiter that can be parsed later
                    const program = await prisma.entertainmentProgram.create({
                        data: Object.assign(Object.assign({ name, // Store as is
                            nameAr }, (ageGroup && { ageGroup })), { 
                            // Include ageGroupSettingId (which can be null/undefined)
                            ageGroupSettingId,
                            gender,
                            illustration,
                            image,
                            branchId,
                            hallId,
                            startDate,
                            endDate, dayPrice: dayPrice ? new client_1.Prisma.Decimal(dayPrice) : null, weekPrice: weekPrice ? new client_1.Prisma.Decimal(weekPrice) : null, monthPrice: monthPrice ? new client_1.Prisma.Decimal(monthPrice) : null, isActive: true, programType: programType }),
                    });
                    console.log(`Program created with ID: ${program.id}`);
                    // 2. Create program hall-subject assignments
                    console.log(`Creating ${hallSubjects.length} hall-subject assignments...`);
                    console.time("Hall-subject assignment creation");
                    const hallSubjectPromises = hallSubjects.map(({ hallId, subjectId }) => prisma.programHallSubject.create({
                        data: {
                            programId: program.id,
                            hallId,
                            subjectId,
                        },
                    }));
                    const createdHallSubjects = await Promise.all(hallSubjectPromises);
                    console.timeEnd("Hall-subject assignment creation");
                    console.log(`Created ${createdHallSubjects.length} hall-subject assignments`);
                    // 3. Create day groups
                    console.log(`Creating ${dayGroups.length} day groups...`);
                    console.time("Day group creation");
                    const dayGroupPromises = dayGroups.map(({ groupNumber, days }) => prisma.programDayGroup.create({
                        data: {
                            programId: program.id,
                            groupNumber,
                            days,
                        },
                    }));
                    const createdDayGroups = await Promise.all(dayGroupPromises);
                    console.timeEnd("Day group creation");
                    console.log(`Created ${createdDayGroups.length} day groups with IDs: ${createdDayGroups
                        .map((g) => g.id)
                        .join(", ")}`);
                    // 4. Generate tables for each day group based on program type
                    console.log("Generating tables for all day groups...");
                    console.time("Table generation");
                    let tables;
                    if (programType === "multi") {
                        tables = await this.generateTablesMulti(prisma, program.id, createdDayGroups, createdHallSubjects);
                    }
                    else if (programType === "gender_filtered") {
                        tables = await this.generateTablesGenderFiltered(prisma, program.id, createdDayGroups, createdHallSubjects);
                    }
                    else {
                        // Default to single mode
                        tables = await this.generateTables(prisma, program.id, createdDayGroups, createdHallSubjects);
                    }
                    console.timeEnd("Table generation");
                    console.log(`Generated ${tables.length} tables`);
                    // 5. Generate student groups and their rotation pattern
                    console.log("Generating student groups and rotation patterns...");
                    console.time("Student group generation");
                    await this.generateStudentGroups(prisma, program.id, tables);
                    console.timeEnd("Student group generation");
                    console.log("Generated student groups and rotation patterns");
                    return program;
                });
                console.timeEnd("Total program creation time");
                console.log("END: createProgram method completed successfully");
                return res.status(200).json({
                    success: true,
                    message: "Entertainment program created successfully",
                });
            }
            catch (error) {
                console.error("Error creating entertainment program:", error);
                console.log("END: createProgram method - error occurred");
                return res.status(500).json({
                    success: false,
                    message: "Failed to create entertainment program",
                    error: error.message,
                });
            }
        };
        this.getProgramTables = async (req, res) => {
            try {
                const { id: programId } = req.params;
                console.log("req.params", req.params);
                if (!programId) {
                    return res.status(400).json({
                        success: false,
                        message: "Program ID is required",
                    });
                }
                // Check if program exists - Include break-related fields
                const program = await index_1.prismaService.prisma.entertainmentProgram.findUnique({
                    where: { id: programId },
                    include: {
                        dayGroups: true,
                        hallSubjects: {
                            include: {
                                hall: true,
                                subject: true,
                            },
                        },
                    },
                });
                if (!program) {
                    return res.status(404).json({
                        success: false,
                        message: "Program not found",
                    });
                }
                // Get all tables for this program without student group rotations
                const tables = await index_1.prismaService.prisma.programTable.findMany({
                    where: { programId },
                    orderBy: { tableNumber: "asc" },
                    include: {
                        dayGroup: true,
                        tableDays: {
                            include: {
                                cells: {
                                    include: {
                                        hallSubject: {
                                            include: {
                                                hall: true,
                                                subject: true,
                                            },
                                        },
                                        hallClass: true,
                                    },
                                },
                            },
                        },
                    },
                });
                // Group tables by dayGroup.groupNumber with proper typing
                const tablesByDayGroup = {};
                tables.forEach((table) => {
                    const dayGroupNumber = table.dayGroup.groupNumber;
                    if (!tablesByDayGroup[dayGroupNumber]) {
                        tablesByDayGroup[dayGroupNumber] = [];
                    }
                    tablesByDayGroup[dayGroupNumber].push({
                        id: table.id,
                        tableCode: table.tableCode,
                        tableNumber: table.tableNumber,
                        dayGroup: {
                            id: table.dayGroup.id,
                            groupNumber: table.dayGroup.groupNumber,
                            days: table.dayGroup.days,
                        },
                        days: table.tableDays.map((day) => {
                            // First map all cells to schedule items
                            let schedule = day.cells
                                .map((cell) => {
                                // We'll still filter out any legacy -1 class numbers
                                const isBreak = cell.hallClass.classNumber === -1;
                                return {
                                    id: cell.id,
                                    classNumber: cell.hallClass.classNumber,
                                    timeFrom: cell.hallClass.timeFrom,
                                    timeTo: cell.hallClass.timeTo,
                                    isBreak,
                                    hall: {
                                        id: cell.hallSubject.hall.id,
                                        name: cell.hallSubject.hall.name,
                                        hallNo: cell.hallSubject.hall.hallNo,
                                    },
                                    subject: {
                                        id: cell.hallSubject.subject.id,
                                        name: cell.hallSubject.subject.name,
                                    },
                                };
                            })
                                // Filter out any break classes that might exist in older data
                                .filter((cell) => !cell.isBreak)
                                // Keep the sorting to maintain order
                                .sort((a, b) => a.classNumber - b.classNumber);
                            // If program has enableBreak, we need to handle class scheduling differently
                            if (program.enableBreak &&
                                program.breakMinutes &&
                                program.breakMinutes > 0 &&
                                schedule.length > 0) {
                                let currentStartTime = null;
                                // First pass: Compact the schedule by making classes back-to-back
                                schedule = schedule.map((item, index) => {
                                    // For the first class, keep its original start time
                                    if (index === 0) {
                                        const [startHours, startMinutes] = item.timeFrom
                                            .split(":")
                                            .map(Number);
                                        currentStartTime = new Date();
                                        currentStartTime.setHours(startHours, startMinutes, 0);
                                        // Calculate class duration from original start/end times
                                        const [endHours, endMinutes] = item.timeTo
                                            .split(":")
                                            .map(Number);
                                        const originalEndTime = new Date();
                                        originalEndTime.setHours(endHours, endMinutes, 0);
                                        // We want to reduce each class by the same amount to fit the break
                                        // Calculate how many minutes to reduce from each class
                                        const totalClassMinutes = schedule.reduce((total, classItem) => {
                                            const [cStartHours, cStartMinutes] = classItem.timeFrom
                                                .split(":")
                                                .map(Number);
                                            const [cEndHours, cEndMinutes] = classItem.timeTo
                                                .split(":")
                                                .map(Number);
                                            const cStartTime = new Date();
                                            cStartTime.setHours(cStartHours, cStartMinutes, 0);
                                            const cEndTime = new Date();
                                            cEndTime.setHours(cEndHours, cEndMinutes, 0);
                                            return (total +
                                                (cEndTime.getTime() - cStartTime.getTime()) /
                                                    (1000 * 60));
                                        }, 0);
                                        // Distribute break time equally among classes
                                        const minutesToReducePerClass = (program.breakMinutes || 0) / schedule.length;
                                        // Calculate this class's original duration and adjust it
                                        const originalDuration = (originalEndTime.getTime() - currentStartTime.getTime()) /
                                            (1000 * 60);
                                        const adjustedDuration = originalDuration - minutesToReducePerClass;
                                        // Calculate new end time
                                        const newEndTime = new Date(currentStartTime);
                                        newEndTime.setMinutes(newEndTime.getMinutes() + adjustedDuration);
                                        // Format new end time
                                        const newEndHours = newEndTime
                                            .getHours()
                                            .toString()
                                            .padStart(2, "0");
                                        const newEndMinutes = newEndTime
                                            .getMinutes()
                                            .toString()
                                            .padStart(2, "0");
                                        const newEndTimeStr = `${newEndHours}:${newEndMinutes}`;
                                        // Update current start time for next class
                                        currentStartTime = new Date(newEndTime);
                                        return Object.assign(Object.assign({}, item), { timeFrom: item.timeFrom, timeTo: newEndTimeStr });
                                    }
                                    // For all other classes, start immediately after the previous class
                                    else {
                                        if (!currentStartTime) {
                                            // This should never happen if index > 0, but TypeScript doesn't know that
                                            return item;
                                        }
                                        // Format current start time for this class
                                        const startHours = currentStartTime
                                            .getHours()
                                            .toString()
                                            .padStart(2, "0");
                                        const startMinutes = currentStartTime
                                            .getMinutes()
                                            .toString()
                                            .padStart(2, "0");
                                        const newStartTimeStr = `${startHours}:${startMinutes}`;
                                        // Calculate this class's original duration
                                        const [origStartHours, origStartMinutes] = item.timeFrom
                                            .split(":")
                                            .map(Number);
                                        const [origEndHours, origEndMinutes] = item.timeTo
                                            .split(":")
                                            .map(Number);
                                        const origStartTime = new Date();
                                        origStartTime.setHours(origStartHours, origStartMinutes, 0);
                                        const origEndTime = new Date();
                                        origEndTime.setHours(origEndHours, origEndMinutes, 0);
                                        const originalDuration = (origEndTime.getTime() - origStartTime.getTime()) /
                                            (1000 * 60);
                                        // Reduce duration by break distribution amount
                                        const minutesToReducePerClass = (program.breakMinutes || 0) / schedule.length;
                                        const adjustedDuration = originalDuration - minutesToReducePerClass;
                                        // Calculate new end time
                                        const newEndTime = new Date(currentStartTime);
                                        newEndTime.setMinutes(newEndTime.getMinutes() + adjustedDuration);
                                        // Format new end time
                                        const newEndHours = newEndTime
                                            .getHours()
                                            .toString()
                                            .padStart(2, "0");
                                        const newEndMinutes = newEndTime
                                            .getMinutes()
                                            .toString()
                                            .padStart(2, "0");
                                        const newEndTimeStr = `${newEndHours}:${newEndMinutes}`;
                                        // Update current start time for next class
                                        currentStartTime = new Date(newEndTime);
                                        return Object.assign(Object.assign({}, item), { timeFrom: newStartTimeStr, timeTo: newEndTimeStr });
                                    }
                                });
                                // Second pass: Insert the break if breakAfterClass is specified
                                if (program.breakAfterClass) {
                                    // Find the class after which to insert the break
                                    const breakAfterIndex = schedule.findIndex((item) => item.classNumber === program.breakAfterClass);
                                    if (breakAfterIndex !== -1) {
                                        const classBeforeBreak = schedule[breakAfterIndex];
                                        // Parse the end time of the class before break
                                        const [breakStartHours, breakStartMinutes] = classBeforeBreak.timeTo.split(":").map(Number);
                                        // Calculate break end time
                                        const breakStartDate = new Date();
                                        breakStartDate.setHours(breakStartHours, breakStartMinutes, 0);
                                        const breakEndDate = new Date(breakStartDate);
                                        breakEndDate.setMinutes(breakEndDate.getMinutes() + (program.breakMinutes || 0));
                                        // Format the break end time
                                        const breakEndHours = breakEndDate
                                            .getHours()
                                            .toString()
                                            .padStart(2, "0");
                                        const breakEndMinutes = breakEndDate
                                            .getMinutes()
                                            .toString()
                                            .padStart(2, "0");
                                        const breakEndTime = `${breakEndHours}:${breakEndMinutes}`;
                                        // Create a break item
                                        const breakItem = {
                                            id: `break-${day.id}-after-${program.breakAfterClass}`,
                                            classNumber: program.breakAfterClass + 0.5,
                                            timeFrom: classBeforeBreak.timeTo,
                                            timeTo: breakEndTime,
                                            isBreak: true,
                                            hall: {
                                                id: "break",
                                                name: "Break",
                                                hallNo: "N/A",
                                            },
                                            subject: {
                                                id: "break",
                                                name: "Break",
                                            },
                                        };
                                        // Insert the break after the specified class
                                        schedule.splice(breakAfterIndex + 1, 0, breakItem);
                                        // Update all classes after the break to start after it
                                        if (breakAfterIndex + 2 < schedule.length) {
                                            // Start with the first class after the break
                                            let nextStartTime = new Date(breakEndDate);
                                            // Update all subsequent classes
                                            for (let i = breakAfterIndex + 2; i < schedule.length; i++) {
                                                const currentClass = schedule[i];
                                                // Parse the class duration (preserve it)
                                                const [classStartHours, classStartMinutes] = currentClass.timeFrom.split(":").map(Number);
                                                const [classEndHours, classEndMinutes] = currentClass.timeTo.split(":").map(Number);
                                                const classStartTime = new Date();
                                                classStartTime.setHours(classStartHours, classStartMinutes, 0);
                                                const classEndTime = new Date();
                                                classEndTime.setHours(classEndHours, classEndMinutes, 0);
                                                const classDuration = (classEndTime.getTime() - classStartTime.getTime()) /
                                                    (1000 * 60);
                                                // Format new start time
                                                const nextStartHours = nextStartTime
                                                    .getHours()
                                                    .toString()
                                                    .padStart(2, "0");
                                                const nextStartMinutes = nextStartTime
                                                    .getMinutes()
                                                    .toString()
                                                    .padStart(2, "0");
                                                // Calculate new end time
                                                const nextEndTime = new Date(nextStartTime);
                                                nextEndTime.setMinutes(nextEndTime.getMinutes() + classDuration);
                                                // Format new end time
                                                const nextEndHours = nextEndTime
                                                    .getHours()
                                                    .toString()
                                                    .padStart(2, "0");
                                                const nextEndMinutes = nextEndTime
                                                    .getMinutes()
                                                    .toString()
                                                    .padStart(2, "0");
                                                // Update class times
                                                currentClass.timeFrom = `${nextStartHours}:${nextStartMinutes}`;
                                                currentClass.timeTo = `${nextEndHours}:${nextEndMinutes}`;
                                                // Update next start time for the next class
                                                nextStartTime = new Date(nextEndTime);
                                            }
                                        }
                                    }
                                }
                            }
                            return {
                                id: day.id,
                                day: day.day,
                                capacity: day.capacity,
                                bookedSeats: day.bookedSeats,
                                availableSeats: day.availableSeats,
                                schedule,
                            };
                        }),
                    });
                });
                // Include break information in the program data
                const programData = {
                    id: program.id,
                    name: program.name,
                    nameAr: program.nameAr,
                    startDate: program.startDate,
                    endDate: program.endDate,
                    enableBreak: program.enableBreak,
                    breakAfterClass: program.breakAfterClass,
                    breakMinutes: program.breakMinutes,
                };
                return res.status(200).json({
                    success: true,
                    data: {
                        program: programData,
                        dayGroup1Tables: tablesByDayGroup[1] || [],
                        dayGroup2Tables: tablesByDayGroup[2] || [],
                    },
                });
            }
            catch (error) {
                console.error("Error fetching program tables:", error);
                return res.status(500).json({
                    success: false,
                    message: "Error fetching program tables",
                    error: error.message,
                });
            }
        };
    }
    /**
     * Validate the input data
     */
    validateInput(input) {
        console.log("START: validateInput method called");
        const errors = [];
        // Check required fields
        if (!input.name)
            errors.push({ field: "name", message: "Name is required" });
        if (!input.nameAr)
            errors.push({ field: "nameAr", message: "Arabic name is required" });
        if (!input.ageGroup)
            errors.push({ field: "ageGroup", message: "Age group is required" });
        if (!input.gender)
            errors.push({ field: "gender", message: "Gender is required" });
        if (!input.branchId)
            errors.push({ field: "branchId", message: "Branch ID is required" });
        if (!input.hallId)
            errors.push({ field: "hallId", message: "Hall ID is required" });
        if (!input.startDate)
            errors.push({ field: "startDate", message: "Start date is required" });
        if (!input.endDate)
            errors.push({ field: "endDate", message: "End date is required" });
        // Check arrays
        if (!input.dayGroups || input.dayGroups.length === 0) {
            errors.push({
                field: "dayGroups",
                message: "At least one day group is required",
            });
        }
        else if (input.dayGroups.length > 2) {
            errors.push({
                field: "dayGroups",
                message: "Maximum of 2 day groups allowed",
            });
        }
        else {
            // Check each day group
            input.dayGroups.forEach((group, index) => {
                if (!group.days || group.days.length === 0) {
                    errors.push({
                        field: `dayGroups[${index}].days`,
                        message: "Days are required for day group",
                    });
                }
                else if (group.days.length !== 3) {
                    errors.push({
                        field: `dayGroups[${index}].days`,
                        message: "Each day group must have exactly 3 days",
                    });
                }
            });
        }
        if (!input.hallSubjects || input.hallSubjects.length === 0) {
            errors.push({
                field: "hallSubjects",
                message: "At least one hall-subject assignment is required",
            });
        }
        // Check dates
        if (input.startDate &&
            input.endDate &&
            new Date(input.startDate) >= new Date(input.endDate)) {
            errors.push({
                field: "endDate",
                message: "End date must be after start date",
            });
        }
        // Validate programType if provided
        if (input.programType &&
            !["single", "multi", "gender_filtered"].includes(input.programType)) {
            errors.push({
                field: "programType",
                message: "Program type must be 'single', 'multi', or 'gender_filtered'",
            });
        }
        console.log(`Validation completed with ${errors.length} errors`);
        if (errors.length > 0) {
            console.log("Validation errors:", errors);
        }
        console.log("END: validateInput method");
        return errors;
    }
    /**
     * Generate tables for each day group (Single-subject implementation - unchanged)
     */
    async generateTables(prisma, programId, dayGroups, hallSubjects) {
        console.log("START: generateTables method called (single-subject mode)");
        const allTables = [];
        // Generate tables for each day group based on the number of hall-subject assignments
        for (const dayGroup of dayGroups) {
            const tableCount = hallSubjects.length;
            // Pass the day group number to add to the table codes
            const tableCodes = this.generateTableCodes(tableCount, dayGroup.groupNumber);
            console.log(`Generating ${tableCount} tables for day group ${dayGroup.groupNumber} (ID: ${dayGroup.id})`);
            console.log(`Table codes generated: ${tableCodes.join(", ")}`);
            for (let i = 0; i < tableCount; i++) {
                try {
                    console.log(`Creating table ${tableCodes[i]} (${i + 1}/${tableCount})...`);
                    // Create table
                    const table = await prisma.programTable.create({
                        data: {
                            programId,
                            dayGroupId: dayGroup.id,
                            tableCode: tableCodes[i],
                            tableNumber: i + 1,
                        },
                    });
                    console.log(`Table created with ID: ${table.id}`);
                    allTables.push(table);
                    // Create table days for each day in the group
                    console.log(`Creating days for table ${tableCodes[i]}...`);
                    for (const day of dayGroup.days) {
                        console.log(`Creating day ${day} for table ${tableCodes[i]}...`);
                        const tableDay = await prisma.programTableDay.create({
                            data: {
                                tableId: table.id,
                                day,
                                capacity: 30,
                                bookedSeats: 0,
                                availableSeats: 30,
                            },
                        });
                        console.log(`TableDay created with ID: ${tableDay.id}`);
                        // Create cells for this day
                        console.log(`Creating cells for day ${day} in table ${tableCodes[i]}...`);
                        console.time(`Cell creation for table ${tableCodes[i]}, day ${day}`);
                        await this.createTableCells(prisma, tableDay.id, hallSubjects, i, // table index
                        day, dayGroup.days.indexOf(day) // day index within group
                        );
                        console.timeEnd(`Cell creation for table ${tableCodes[i]}, day ${day}`);
                    }
                    console.log(`Completed table ${tableCodes[i]} with all days and cells`);
                }
                catch (error) {
                    console.error(`Error creating table ${tableCodes[i]}:`, error);
                    throw error;
                }
            }
        }
        console.log(`END: generateTables method with ${allTables.length} tables created`);
        return allTables;
    }
    /**
     * NEW: Generate tables for each day group in multi-subject mode
     * With special handling for 6 halls with 2 subjects each
     */
    async generateTablesMulti(prisma, programId, dayGroups, hallSubjects) {
        console.log("START: generateTablesMulti method called (multi-subject mode)");
        const allTables = [];
        // Get unique hall IDs to determine table count
        const uniqueHallIds = [...new Set(hallSubjects.map((hs) => hs.hallId))];
        console.log(`Detected ${uniqueHallIds.length} unique halls for multi-subject mode`);
        // Group hall subjects by hall ID for later use
        const hallSubjectsByHall = {};
        hallSubjects.forEach((hs) => {
            if (!hallSubjectsByHall[hs.hallId]) {
                hallSubjectsByHall[hs.hallId] = [];
            }
            hallSubjectsByHall[hs.hallId].push(hs);
        });
        // Check if we have the special case: 6 halls with 2 subjects each (12 total subjects)
        const isFixedPatternCase = uniqueHallIds.length === 6 &&
            hallSubjects.length === 12 &&
            Object.values(hallSubjectsByHall).every((subjects) => subjects.length === 2);
        if (isFixedPatternCase) {
            console.log("Detected special case: 6 halls with 2 subjects each - using fixed pattern algorithm");
        }
        // Generate tables for each day group based on the number of unique halls
        for (const dayGroup of dayGroups) {
            // For the special case, always create 6 tables
            const tableCount = isFixedPatternCase ? 6 : uniqueHallIds.length;
            // Pass the day group number to add to the table codes
            const tableCodes = this.generateTableCodes(tableCount, dayGroup.groupNumber);
            console.log(`Generating ${tableCount} tables for day group ${dayGroup.groupNumber} (ID: ${dayGroup.id}) in multi-subject mode`);
            console.log(`Table codes generated: ${tableCodes.join(", ")}`);
            for (let i = 0; i < tableCount; i++) {
                try {
                    console.log(`Creating table ${tableCodes[i]} (${i + 1}/${tableCount})...`);
                    // Create table
                    const table = await prisma.programTable.create({
                        data: {
                            programId,
                            dayGroupId: dayGroup.id,
                            tableCode: tableCodes[i],
                            tableNumber: i + 1,
                        },
                    });
                    console.log(`Table created with ID: ${table.id}`);
                    allTables.push(table);
                    // Create table days for each day in the group
                    console.log(`Creating days for table ${tableCodes[i]}...`);
                    for (const day of dayGroup.days) {
                        console.log(`Creating day ${day} for table ${tableCodes[i]}...`);
                        const tableDay = await prisma.programTableDay.create({
                            data: {
                                tableId: table.id,
                                day,
                                capacity: 30,
                                bookedSeats: 0,
                                availableSeats: 30,
                            },
                        });
                        console.log(`TableDay created with ID: ${tableDay.id}`);
                        // Use the appropriate cell creation method based on whether it's the special case
                        console.log(`Creating cells for day ${day} in table ${tableCodes[i]} (${isFixedPatternCase ? "fixed pattern" : "regular multi-subject"} mode)...`);
                        console.time(`Cell creation for table ${tableCodes[i]}, day ${day}`);
                        if (isFixedPatternCase) {
                            await this.createTableCellsFixedPattern(prisma, tableDay.id, hallSubjects, hallSubjectsByHall, i, // table index
                            day, dayGroup.days.indexOf(day) // day index within group
                            );
                        }
                        else {
                            await this.createTableCellsMulti(prisma, tableDay.id, hallSubjects, hallSubjectsByHall, i, // table index
                            day, dayGroup.days.indexOf(day), // day index within group
                            uniqueHallIds.length // number of unique halls
                            );
                        }
                        console.timeEnd(`Cell creation for table ${tableCodes[i]}, day ${day}`);
                    }
                    console.log(`Completed table ${tableCodes[i]} with all days and cells in multi-subject mode`);
                }
                catch (error) {
                    console.error(`Error creating table ${tableCodes[i]} in multi-subject mode:`, error);
                    throw error;
                }
            }
        }
        console.log(`END: generateTablesMulti method with ${allTables.length} tables created`);
        return allTables;
    }
    /**
     * Create cells for a table day (Single-subject implementation - unchanged)
     */
    async createTableCells(prisma, tableDayId, hallSubjects, tableIndex, day, dayIndex) {
        console.log(`START: createTableCells for tableDay ${tableDayId}, day ${day}, table index ${tableIndex}`);
        try {
            // Fetch all halls with their classes
            const hallIds = [...new Set(hallSubjects.map((hs) => hs.hallId))];
            console.log(`Fetching classes for ${hallIds.length} unique halls`);
            const hallsWithClasses = await Promise.all(hallIds.map(async (hallId) => {
                const hall = await prisma.hall.findUnique({
                    where: { id: hallId },
                    include: {
                        hallClasses: {
                            orderBy: { classNumber: "asc" },
                        },
                    },
                });
                return hall;
            }));
            console.log(`Retrieved hall data with classes for ${hallsWithClasses.length} halls`);
            // Get hall classes for all halls
            const hallClassesByHall = hallsWithClasses.reduce((acc, hall) => {
                if (hall && hall.hallClasses) {
                    acc[hall.id] = hall.hallClasses.filter((c) => c.classNumber !== -1); // Exclude any break classes
                    console.log(`Hall ${hall.id} (${hall.name}) has ${acc[hall.id].length} classes (excluding breaks)`);
                }
                return acc;
            }, {});
            // Get all regular class numbers (excluding any with classNumber -1)
            const allClassNumbers = [
                ...new Set(Object.values(hallClassesByHall)
                    .flat()
                    .map((c) => c.classNumber)),
            ].sort((a, b) => a - b);
            console.log(`Found ${allClassNumbers.length} unique class numbers: ${allClassNumbers.join(", ")}`);
            // Calculate important values
            const subjectCount = hallSubjects.length;
            const actualIntervalCount = allClassNumbers.length;
            console.log(`Table distribution parameters: subjectCount=${subjectCount}, actualIntervalCount=${actualIntervalCount}`);
            // For each interval (class number)
            let createdCellCount = 0;
            let skippedCellCount = 0;
            console.log(`Creating cells using Latin Square distribution pattern...`);
            for (let intervalIndex = 0; intervalIndex < actualIntervalCount; intervalIndex++) {
                const classNumber = allClassNumbers[intervalIndex];
                // Latin Square distribution pattern - preserved
                const absoluteCellIndex = dayIndex * actualIntervalCount + intervalIndex;
                // Apply rotation based on table index to create the Latin Square
                const subjectIndex = (absoluteCellIndex + tableIndex) % subjectCount;
                const hallSubject = hallSubjects[subjectIndex];
                // Find the hall class for this interval in this hall
                const hallClasses = hallClassesByHall[hallSubject.hallId] || [];
                const hallClass = hallClasses.find((c) => c.classNumber === classNumber);
                // Skip if this hall doesn't have a class for this interval
                if (!hallClass) {
                    console.log(`Skipping cell: hall ${hallSubject.hallId} has no class with number ${classNumber}`);
                    skippedCellCount++;
                    continue;
                }
                // Create regular cell
                await prisma.programTableCell.create({
                    data: {
                        tableDayId,
                        hallSubjectId: hallSubject.id,
                        hallClassId: hallClass.id,
                    },
                });
                createdCellCount++;
            }
            console.log(`Created ${createdCellCount} cells, skipped ${skippedCellCount} combinations`);
            console.log(`END: createTableCells completed successfully for tableDay ${tableDayId}`);
        }
        catch (error) {
            console.error(`Error creating table cells for day ${day}:`, error);
            throw error;
        }
    }
    /**
     * NEW: Create cells for a table day in multi-subject mode
     */
    async createTableCellsMulti(prisma, tableDayId, hallSubjects, hallSubjectsByHall, tableIndex, day, dayIndex, uniqueHallCount) {
        console.log(`START: createTableCellsMulti for tableDay ${tableDayId}, day ${day}, table index ${tableIndex}`);
        try {
            // Fetch all halls with their classes
            const hallIds = [...new Set(hallSubjects.map((hs) => hs.hallId))];
            console.log(`Fetching classes for ${hallIds.length} unique halls in multi-subject mode`);
            const hallsWithClasses = await Promise.all(hallIds.map(async (hallId) => {
                const hall = await prisma.hall.findUnique({
                    where: { id: hallId },
                    include: {
                        hallClasses: {
                            orderBy: { classNumber: "asc" },
                        },
                    },
                });
                return hall;
            }));
            console.log(`Retrieved hall data with classes for ${hallsWithClasses.length} halls`);
            // Get hall classes for all halls
            const hallClassesByHall = hallsWithClasses.reduce((acc, hall) => {
                if (hall && hall.hallClasses) {
                    acc[hall.id] = hall.hallClasses.filter((c) => c.classNumber !== -1); // Exclude any break classes
                    console.log(`Hall ${hall.id} (${hall.name}) has ${acc[hall.id].length} classes (excluding breaks)`);
                }
                return acc;
            }, {});
            // Get all regular class numbers (excluding any with classNumber -1)
            const allClassNumbers = [
                ...new Set(Object.values(hallClassesByHall)
                    .flat()
                    .map((c) => c.classNumber)),
            ].sort((a, b) => a - b);
            console.log(`Found ${allClassNumbers.length} unique class numbers: ${allClassNumbers.join(", ")}`);
            // Calculate important values
            const subjectCount = hallSubjects.length;
            const actualIntervalCount = allClassNumbers.length;
            console.log(`Multi-subject table distribution parameters: uniqueHallCount=${uniqueHallCount}, subjectCount=${subjectCount}, actualIntervalCount=${actualIntervalCount}`);
            // Initialize a structure to track used halls per time slot
            // This prevents a hall from being scheduled for two different subjects at the same time
            const usedHallsInTimeSlot = {};
            allClassNumbers.forEach((classNumber) => {
                usedHallsInTimeSlot[classNumber] = new Set();
            });
            // For each interval (class number)
            let createdCellCount = 0;
            let skippedCellCount = 0;
            let conflictCount = 0;
            // We need to assign all subjects to time slots
            // But we need to ensure no hall is used twice in the same time slot
            console.log(`Creating cells using modified Latin Square distribution for multi-subject halls...`);
            // First, create a preliminary assignment using the Latin Square pattern
            const preliminaryAssignments = [];
            for (let subjectIndex = 0; subjectIndex < subjectCount; subjectIndex++) {
                // Calculate which time slot this subject should be in using Latin Square
                const timeSlotOffset = (subjectIndex - tableIndex + subjectCount) % subjectCount;
                const timeSlotIndex = Math.floor(timeSlotOffset % actualIntervalCount);
                const dayOffset = Math.floor(timeSlotOffset / actualIntervalCount);
                // Only include assignments for the current day
                if (dayOffset === dayIndex) {
                    const classNumber = allClassNumbers[timeSlotIndex];
                    const hallSubject = hallSubjects[subjectIndex];
                    preliminaryAssignments.push({
                        subjectIndex,
                        timeSlotIndex,
                        classNumber,
                        hallSubject,
                    });
                }
            }
            console.log(`Generated ${preliminaryAssignments.length} preliminary assignments`);
            // Now resolve conflicts - two subjects from the same hall can't be scheduled at the same time
            for (const assignment of preliminaryAssignments) {
                const { classNumber, hallSubject } = assignment;
                const hallId = hallSubject.hallId;
                // Check if this hall is already used in this time slot
                if (usedHallsInTimeSlot[classNumber].has(hallId)) {
                    console.log(`Conflict: Hall ${hallId} already assigned in time slot ${classNumber}`);
                    conflictCount++;
                    // Try to find another available time slot for this subject
                    const availableTimeSlots = allClassNumbers.filter((cn) => !usedHallsInTimeSlot[cn].has(hallId));
                    if (availableTimeSlots.length > 0) {
                        // Reassign to an available time slot
                        const newClassNumber = availableTimeSlots[0];
                        console.log(`Reassigning subject to time slot ${newClassNumber}`);
                        // Find the hall class for this new interval
                        const hallClasses = hallClassesByHall[hallId] || [];
                        const hallClass = hallClasses.find((c) => c.classNumber === newClassNumber);
                        if (hallClass) {
                            // Create cell with the new time slot
                            await prisma.programTableCell.create({
                                data: {
                                    tableDayId,
                                    hallSubjectId: hallSubject.id,
                                    hallClassId: hallClass.id,
                                },
                            });
                            // Mark this hall as used in the new time slot
                            usedHallsInTimeSlot[newClassNumber].add(hallId);
                            createdCellCount++;
                        }
                        else {
                            console.log(`Skipping: Hall ${hallId} has no class with number ${newClassNumber}`);
                            skippedCellCount++;
                        }
                    }
                    else {
                        console.log(`No available time slots for hall ${hallId}, subject skipped`);
                        skippedCellCount++;
                    }
                }
                else {
                    // No conflict, create cell as normal
                    const hallClasses = hallClassesByHall[hallId] || [];
                    const hallClass = hallClasses.find((c) => c.classNumber === classNumber);
                    if (hallClass) {
                        await prisma.programTableCell.create({
                            data: {
                                tableDayId,
                                hallSubjectId: hallSubject.id,
                                hallClassId: hallClass.id,
                            },
                        });
                        // Mark this hall as used in this time slot
                        usedHallsInTimeSlot[classNumber].add(hallId);
                        createdCellCount++;
                    }
                    else {
                        console.log(`Skipping: Hall ${hallId} has no class with number ${classNumber}`);
                        skippedCellCount++;
                    }
                }
            }
            console.log(`Created ${createdCellCount} cells, skipped ${skippedCellCount} combinations, resolved ${conflictCount} hall conflicts`);
            console.log(`END: createTableCellsMulti completed successfully for tableDay ${tableDayId}`);
        }
        catch (error) {
            console.error(`Error creating table cells for day ${day} in multi-subject mode:`, error);
            throw error;
        }
    }
    /**
     * Generate student groups and their rotation patterns
     * (Remains mostly the same but with a comment about accommodating both modes)
     */
    async generateStudentGroups(prisma, programId, tables) {
        console.log("START: generateStudentGroups method called");
        try {
            // Group tables by day group
            const tablesByDayGroup = this.groupTablesByDayGroup(tables);
            const dayGroupCount = Object.keys(tablesByDayGroup).length;
            console.log(`Tables grouped by ${dayGroupCount} day groups`);
            // For each day group, create student groups
            for (const [dayGroupId, dayGroupTables] of Object.entries(tablesByDayGroup)) {
                // Sort tables by tableNumber to ensure consistent ordering
                const sortedTables = [...dayGroupTables].sort((a, b) => a.tableNumber - b.tableNumber);
                // Number of groups equals number of tables
                // This works for both single and multi-subject modes since we generate
                // the appropriate number of tables in each mode
                const groupCount = sortedTables.length;
                console.log(`Generating ${groupCount} student groups for day group ${dayGroupId}`);
                console.log(`Sorted tables: ${sortedTables.map((t) => t.tableCode).join(", ")}`);
                // Create student groups with rotation pattern
                for (let groupNumber = 1; groupNumber <= groupCount; groupNumber++) {
                    // Calculate student ID ranges (30 students per group)
                    const minStudentId = (groupNumber - 1) * 30 + 1;
                    const maxStudentId = groupNumber * 30;
                    console.log(`Creating student group ${groupNumber} for students ${minStudentId}-${maxStudentId}...`);
                    // Create the student group
                    const studentGroup = await prisma.programStudentGroup.create({
                        data: {
                            programId,
                            groupNumber,
                            name: `Group ${groupNumber} (Students ${minStudentId}-${maxStudentId})`,
                            minStudentId,
                            maxStudentId,
                        },
                    });
                    console.log(`Student group created with ID: ${studentGroup.id}`);
                    // Generate rotation pattern for this group
                    console.log(`Creating 4-week rotation pattern for group ${groupNumber}...`);
                    let rotationLog = [];
                    // Create rotation entries for 4 weeks
                    for (let weekNumber = 1; weekNumber <= 4; weekNumber++) {
                        // Calculate table index with rotation
                        // This pattern works for both single and multi modes
                        const tableIndex = (groupNumber - 1 + weekNumber - 1) % groupCount;
                        const tableId = sortedTables[tableIndex].id;
                        const tableCode = sortedTables[tableIndex].tableCode;
                        rotationLog.push(`Week ${weekNumber}: Table ${tableCode} (index ${tableIndex})`);
                        await prisma.programTableRotation.create({
                            data: {
                                studentGroupId: studentGroup.id,
                                tableId,
                                weekNumber,
                            },
                        });
                    }
                    console.log(`Rotation pattern for Group ${groupNumber}:`);
                    rotationLog.forEach((log) => console.log(`  ${log}`));
                }
            }
            console.log("END: generateStudentGroups completed successfully");
        }
        catch (error) {
            console.error("Error generating student groups:", error);
            throw error;
        }
    }
    /**
     * Helper method to generate A, B, C, ... codes for tables
     */
    generateTableCodes(count, groupNumber) {
        console.log(`Generating ${count} table codes for group ${groupNumber}`);
        const codes = [];
        for (let i = 0; i < Math.min(count, 26); i++) {
            // ASCII code for 'A' is 65
            // Append group number to the letter code (A1, B1, C1, etc.)
            codes.push(String.fromCharCode(65 + i) + groupNumber);
        }
        return codes;
    }
    /**
     * Group tables by day group
     */
    groupTablesByDayGroup(tables) {
        console.log(`Grouping ${tables.length} tables by day group`);
        const result = tables.reduce((acc, table) => {
            if (!acc[table.dayGroupId]) {
                acc[table.dayGroupId] = [];
            }
            acc[table.dayGroupId].push(table);
            return acc;
        }, {});
        // Log the grouping results
        Object.keys(result).forEach((dayGroupId) => {
            console.log(`Day group ${dayGroupId}: ${result[dayGroupId].length} tables`);
        });
        return result;
    }
    /**
     * Create cells for a table day using the fixed pattern for 6 halls with 2 subjects each
     */
    async createTableCellsFixedPattern(prisma, tableDayId, hallSubjects, hallSubjectsByHall, tableIndex, day, dayIndex) {
        console.log(`START: createTableCellsFixedPattern for tableDay ${tableDayId}, day ${day}, table index ${tableIndex}, day index ${dayIndex}`);
        try {
            // Define pattern based on the provided example
            // These are the indices of hallSubjects to use for each table, day, and time slot
            // [tableIndex][dayIndex][timeSlotIndex] = subjectIndex
            const fixedPatterns = [
                // Table 0
                [
                    [0, 2, 4, 6], // Day 0 (Sat): S1(H1), S3(H2), S5(H3), S7(H4)
                    [8, 10, 1, 3], // Day 1 (Sun): S9(H5), S11(H6), S2(H7), S4(H8)
                    [5, 7, 9, 11], // Day 2 (Mon): S6(H9), S8(H10), S10(H11), S12(H12)
                ],
                // Table 1
                [
                    [2, 4, 6, 8], // Day 0: S3(H2), S5(H3), S7(H4), S9(H5)
                    [10, 0, 3, 5], // Day 1: S11(H6), S1(H1), S4(H8), S6(H9)
                    [7, 9, 11, 1], // Day 2: S8(H10), S10(H11), S12(H12), S2(H7)
                ],
                // Table 2
                [
                    [4, 6, 8, 10], // Day 0: S5(H3), S7(H4), S9(H5), S11(H6)
                    [0, 3, 5, 7], // Day 1: S1(H1), S4(H8), S6(H9), S8(H10)
                    [9, 11, 1, 2], // Day 2: S10(H11), S12(H12), S2(H7), S3(H2)
                ],
                // Table 3
                [
                    [6, 8, 10, 0], // Day 0: S7(H4), S9(H5), S11(H6), S1(H1)
                    [3, 5, 7, 9], // Day 1: S4(H8), S6(H9), S8(H10), S10(H11)
                    [11, 1, 2, 4], // Day 2: S12(H12), S2(H7), S3(H2), S5(H3)
                ],
                // Table 4
                [
                    [8, 10, 0, 3], // Day 0: S9(H5), S11(H6), S1(H1), S4(H8)
                    [5, 7, 9, 11], // Day 1: S6(H9), S8(H10), S10(H11), S12(H12)
                    [1, 2, 4, 6], // Day 2: S2(H7), S3(H2), S5(H3), S7(H4)
                ],
                // Table 5
                [
                    [10, 0, 3, 5], // Day 0: S11(H6), S1(H1), S4(H8), S6(H9)
                    [7, 9, 11, 1], // Day 1: S8(H10), S10(H11), S12(H12), S2(H7)
                    [2, 4, 6, 8], // Day 2: S3(H2), S5(H3), S7(H4), S9(H5)
                ],
            ];
            // Check if the table and day indices are within bounds
            if (tableIndex >= fixedPatterns.length) {
                throw new Error(`No pattern defined for table index ${tableIndex}`);
            }
            if (dayIndex >= fixedPatterns[tableIndex].length) {
                throw new Error(`No pattern defined for day index ${dayIndex} in table ${tableIndex}`);
            }
            const pattern = fixedPatterns[tableIndex][dayIndex];
            console.log(`Using pattern for table ${tableIndex}, day ${dayIndex}: ${pattern.join(", ")}`);
            // Fetch all halls with their classes
            const hallIds = [...new Set(hallSubjects.map((hs) => hs.hallId))];
            console.log(`Fetching classes for ${hallIds.length} unique halls`);
            const hallsWithClasses = await Promise.all(hallIds.map(async (hallId) => {
                const hall = await prisma.hall.findUnique({
                    where: { id: hallId },
                    include: {
                        hallClasses: {
                            orderBy: { classNumber: "asc" },
                        },
                    },
                });
                return hall;
            }));
            console.log(`Retrieved hall data with classes for ${hallsWithClasses.length} halls`);
            // Create a mapping of hall ID to hall classes
            const hallClassesByHall = {};
            hallsWithClasses.forEach((hall) => {
                if (hall && hall.hallClasses) {
                    hallClassesByHall[hall.id] = hall.hallClasses.filter((c) => c.classNumber !== -1);
                }
            });
            // Get all time slots (class numbers)
            const allClassNumbers = [
                ...new Set(Object.values(hallClassesByHall)
                    .flat()
                    .map((c) => c.classNumber)),
            ].sort((a, b) => a - b);
            // We need at least 4 time slots
            if (allClassNumbers.length < 4) {
                throw new Error(`Fixed pattern requires at least 4 time slots, but only found ${allClassNumbers.length}`);
            }
            const timeSlots = allClassNumbers.slice(0, 4);
            console.log(`Using time slots: ${timeSlots.join(", ")}`);
            // Create cells according to the pattern
            let createdCellCount = 0;
            let skippedCellCount = 0;
            for (let timeSlotIndex = 0; timeSlotIndex < Math.min(pattern.length, timeSlots.length); timeSlotIndex++) {
                const classNumber = timeSlots[timeSlotIndex];
                const subjectIndex = pattern[timeSlotIndex];
                if (subjectIndex >= hallSubjects.length) {
                    console.log(`Skipping: Subject index ${subjectIndex} is out of bounds (max ${hallSubjects.length - 1})`);
                    skippedCellCount++;
                    continue;
                }
                const hallSubject = hallSubjects[subjectIndex];
                const hallId = hallSubject.hallId;
                const hallClasses = hallClassesByHall[hallId] || [];
                const hallClass = hallClasses.find((c) => c.classNumber === classNumber);
                if (!hallClass) {
                    console.log(`Skipping: No class found with number ${classNumber} for hall ${hallId}`);
                    skippedCellCount++;
                    continue;
                }
                // Create the cell
                await prisma.programTableCell.create({
                    data: {
                        tableDayId,
                        hallSubjectId: hallSubject.id,
                        hallClassId: hallClass.id,
                    },
                });
                createdCellCount++;
            }
            console.log(`Created ${createdCellCount} cells, skipped ${skippedCellCount} combinations`);
            console.log(`END: createTableCellsFixedPattern completed successfully for tableDay ${tableDayId}`);
        }
        catch (error) {
            console.error(`Error creating table cells for day ${day} in fixed pattern mode:`, error);
            throw error;
        }
    }
    // ******* gender-filtered ______ Generate tables for halls per time slot *******
    /**
     * Generate tables for gender-filtered program type
     * This implementation strictly follows the fixed pattern shown in the images
     */
    async generateTablesGenderFiltered(prisma, programId, dayGroups, hallSubjects) {
        console.log("START: generateTablesGenderFiltered method called");
        const allTables = [];
        // Get program gender to determine which classes to use for TIME_SLOT halls
        const program = await prisma.entertainmentProgram.findUnique({
            where: { id: programId },
        });
        if (!program) {
            throw new Error(`Program with ID ${programId} not found`);
        }
        const programGender = program.gender;
        console.log(`Program gender: ${programGender}`);
        // Fetch hall details for all halls
        const hallIds = [...new Set(hallSubjects.map((hs) => hs.hallId))];
        const hallsWithDetails = await Promise.all(hallIds.map(async (hallId) => {
            return prisma.hall.findUnique({
                where: { id: hallId },
                include: {
                    hallClasses: {
                        orderBy: { classNumber: "asc" },
                    },
                },
            });
        }));
        // Create mapping of hall ID to hall details and classes
        const hallDetailsMap = {};
        const hallClassesMap = {};
        const perSlotHallIds = new Set();
        hallsWithDetails.forEach((hall) => {
            if (!hall)
                return;
            hallDetailsMap[hall.id] = hall;
            hallClassesMap[hall.id] = hall.hallClasses.filter((c) => c.classNumber !== -1);
            // Identify per-slot halls
            if (hall.gender === "TIME_SLOT") {
                perSlotHallIds.add(hall.id);
                console.log(`Identified per-slot hall: ${hall.id} (${hall.name})`);
            }
        });
        // Check if we have exactly 2 per-slot halls
        if (perSlotHallIds.size !== 2) {
            throw new Error(`Expected exactly 2 per-slot halls, but found ${perSlotHallIds.size}`);
        }
        // STEP 1: Group subjects by hall
        const subjectsByHall = {};
        hallSubjects.forEach((hs) => {
            if (!subjectsByHall[hs.hallId]) {
                subjectsByHall[hs.hallId] = [];
            }
            subjectsByHall[hs.hallId].push(hs);
        });
        // STEP 2: Prepare the ordered list of subjects
        // We'll create an array with 12 positions:
        // - Regular subjects in positions 0-9
        // - Per-slot subjects in positions 10-11
        const orderedSubjects = new Array(12);
        // NEW ENHANCEMENT: Analyze per-slot halls to determine which one should be
        // in position 10 (per-slot 11) and which one in position 11 (per-slot 12)
        let slot11HallId = null;
        let slot12HallId = null;
        // Convert perSlotHallIds to array for easier indexing
        const perSlotHallArray = Array.from(perSlotHallIds);
        if (perSlotHallArray.length === 2) {
            // Check first hall
            const hall1 = perSlotHallArray[0];
            const hall1Classes = hallClassesMap[hall1] || [];
            // Check second hall
            const hall2 = perSlotHallArray[1];
            const hall2Classes = hallClassesMap[hall2] || [];
            // Check which hall has classes 1,2 with the program gender
            const hall1Has12WithProgramGender = hall1Classes.some((c) => (c.classNumber === 1 || c.classNumber === 2) &&
                c.gender === programGender);
            const hall2Has12WithProgramGender = hall2Classes.some((c) => (c.classNumber === 1 || c.classNumber === 2) &&
                c.gender === programGender);
            // Check which hall has classes 3,4 with the program gender
            const hall1Has34WithProgramGender = hall1Classes.some((c) => (c.classNumber === 3 || c.classNumber === 4) &&
                c.gender === programGender);
            const hall2Has34WithProgramGender = hall2Classes.some((c) => (c.classNumber === 3 || c.classNumber === 4) &&
                c.gender === programGender);
            // Determine which hall goes where based on class numbers with matching gender
            if (hall1Has12WithProgramGender && hall2Has34WithProgramGender) {
                // Hall 1 has classes 1,2 with program gender, so it should be per-slot 11 (position 10)
                // Hall 2 has classes 3,4 with program gender, so it should be per-slot 12 (position 11)
                slot11HallId = hall1;
                slot12HallId = hall2;
                console.log(`Hall ${hall1} assigned to per-slot 11 (has classes 1,2 with gender ${programGender})`);
                console.log(`Hall ${hall2} assigned to per-slot 12 (has classes 3,4 with gender ${programGender})`);
            }
            else if (hall2Has12WithProgramGender && hall1Has34WithProgramGender) {
                // Hall 2 has classes 1,2 with program gender, so it should be per-slot 11 (position 10)
                // Hall 1 has classes 3,4 with program gender, so it should be per-slot 12 (position 11)
                slot11HallId = hall2;
                slot12HallId = hall1;
                console.log(`Hall ${hall2} assigned to per-slot 11 (has classes 1,2 with gender ${programGender})`);
                console.log(`Hall ${hall1} assigned to per-slot 12 (has classes 3,4 with gender ${programGender})`);
            }
            else {
                // Fallback: Just assign them in order
                console.log(`Warning: Could not determine which hall has which classes with gender ${programGender}`);
                console.log(`Hall 1 (${hall1}) classes with program gender: ${hall1Classes
                    .filter((c) => c.gender === programGender)
                    .map((c) => c.classNumber)
                    .join(",")}`);
                console.log(`Hall 2 (${hall2}) classes with program gender: ${hall2Classes
                    .filter((c) => c.gender === programGender)
                    .map((c) => c.classNumber)
                    .join(",")}`);
                slot11HallId = hall1;
                slot12HallId = hall2;
            }
        }
        // Fill in per-slot subjects based on the analysis
        if (slot11HallId && slot12HallId) {
            // Position 10 (per-slot 11) - the hall with classes 1,2 matching program gender
            if (subjectsByHall[slot11HallId] &&
                subjectsByHall[slot11HallId].length > 0) {
                orderedSubjects[10] = subjectsByHall[slot11HallId][0];
                console.log(`Assigned per-slot subject from hall ${slot11HallId} to position 10 (per-slot 11)`);
            }
            // Position 11 (per-slot 12) - the hall with classes 3,4 matching program gender
            if (subjectsByHall[slot12HallId] &&
                subjectsByHall[slot12HallId].length > 0) {
                orderedSubjects[11] = subjectsByHall[slot12HallId][0];
                console.log(`Assigned per-slot subject from hall ${slot12HallId} to position 11 (per-slot 12)`);
            }
        }
        else {
            // Fallback to original behavior if analysis failed
            let subjectIndex = 10;
            perSlotHallIds.forEach((hallId) => {
                if (subjectsByHall[hallId] && subjectsByHall[hallId].length > 0) {
                    orderedSubjects[subjectIndex] = subjectsByHall[hallId][0];
                    console.log(`Assigned per-slot subject from hall ${hallId} to position ${subjectIndex} (fallback)`);
                    subjectIndex++;
                }
            });
        }
        // NEW ASSIGNMENT LOGIC FOR REGULAR HALLS
        // Create a mapping of regular hall index to subject positions
        const hallToSubjectPositions = [
            [0, 1], // First hall: Subject 1 & Subject 2
            [2, 3], // Second hall: Subject 3 & Subject 4
            [4, 5], // Third hall: Subject 4 & Subject 6
            [6, 7], // Fourth hall: Subject 7 & Subject 8
            [8, 9], // Fifth hall: Subject 9 & Subject 10
        ];
        // Get all regular halls (exclude per-slot halls)
        const regularHallIds = Object.keys(subjectsByHall).filter((hallId) => !perSlotHallIds.has(hallId));
        // Assign subjects from each regular hall to the specified positions
        regularHallIds.forEach((hallId, hallIndex) => {
            // Get the subjects for this hall
            const subjects = subjectsByHall[hallId];
            // Skip if no mapping for this hall index or if there aren't 2 subjects
            if (hallIndex >= hallToSubjectPositions.length || subjects.length < 2) {
                console.log(`Warning: No mapping for hall index ${hallIndex} or not enough subjects`);
                return;
            }
            // Get the positions where this hall's subjects should go
            const [pos1, pos2] = hallToSubjectPositions[hallIndex];
            // Assign the subjects to the specified positions
            orderedSubjects[pos1] = subjects[0];
            orderedSubjects[pos2] = subjects[1];
            console.log(`Assigned subjects from hall ${hallId} to positions ${pos1} and ${pos2}`);
        });
        // Verify all positions are filled
        for (let i = 0; i < 12; i++) {
            if (!orderedSubjects[i]) {
                console.log(`Warning: No subject assigned to position ${i}`);
            }
        }
        console.log("Subject assignments:");
        orderedSubjects.forEach((subject, index) => {
            if (subject) {
                console.log(`Position ${index}: Hall ${subject.hallId}, Subject ${subject.subjectId}`);
            }
            else {
                console.log(`Position ${index}: EMPTY`);
            }
        });
        // The rest of the function remains unchanged...
        // Fixed approach: Always create exactly 6 tables for gender-filtered mode
        const tableCount = 6;
        // Define the fixed pattern for distributing subjects exactly as in the images
        const fixedPatterns = [
            // table 1
            [
                [10, 0, 11, 1], // Saturday: per-slot(11), Hall-A-Subj1, per-slot(12), Hall-A-Subj2
                [2, 3, 4, 5], // Monday: Hall-B-Subj1, Hall-B-Subj2, Hall-C-Subj1, Hall-C-Subj2
                [6, 7, 8, 9], // Wednesday: Hall-D-Subj1, Hall-D-Subj2, Hall-E-Subj1, Hall-E-Subj2
            ],
            // Table 2
            [
                [0, 2, 1, 3], // Saturday: Hall-A-Subj1, Hall-B-Subj1, Hall-A-Subj2, Hall-B-Subj2
                [4, 10, 6, 11], // Monday: Hall-C-Subj1, per-slot(11), Hall-D-Subj1, per-slot(12)
                [8, 9, 5, 7], // Wednesday: Hall-E-Subj1, Hall-E-Subj2, Hall-C-Subj2, Hall-D-Subj2
            ],
            // Table 3
            [
                [2, 10, 3, 11], // Saturday: Hall-B-Subj1, per-slot(11), Hall-B-Subj2, per-slot(12)
                [0, 6, 8, 9], // Monday: Hall-A-Subj1, Hall-D-Subj1, Hall-E-Subj1, Hall-E-Subj2
                [1, 4, 7, 5], // Wednesday: Hall-A-Subj2, Hall-C-Subj1, Hall-D-Subj2, Hall-C-Subj2
            ],
            // Table 4
            [
                [4, 5, 6, 7], // Saturday: Hall-C-Subj1, Hall-C-Subj2, Hall-D-Subj1, Hall-D-Subj2
                [8, 9, 0, 1], // Monday: Hall-E-Subj1, Hall-E-Subj2, Hall-A-Subj1, Hall-A-Subj2
                [10, 2, 11, 3], // Wednesday: per-slot(11), Hall-B-Subj1, per-slot(12), Hall-B-Subj2
            ],
            // Table 5
            [
                [6, 7, 8, 9], // Saturday: Hall-D-Subj1, Hall-D-Subj2, Hall-E-Subj1, Hall-E-Subj2
                [10, 4, 11, 2], // Monday: per-slot(11), Hall-C-Subj1, per-slot(12), Hall-B-Subj1
                [5, 0, 3, 1], // Wednesday: Hall-C-Subj2, Hall-A-Subj1, Hall-B-Subj2, Hall-A-Subj2
            ],
            // Table 6
            [
                [8, 9, 4, 5], // Saturday: Hall-E-Subj1, Hall-E-Subj2, Hall-C-Subj1, Hall-C-Subj2
                [6, 0, 2, 7], // Monday: Hall-D-Subj1, Hall-A-Subj1, Hall-B-Subj1, Hall-D-Subj2
                [3, 10, 1, 11], // Wednesday: Hall-B-Subj2, per-slot(11), Hall-A-Subj2, per-slot(12)
            ],
        ];
        // Generate tables for each day group
        for (const dayGroup of dayGroups) {
            // Generate table codes
            const tableCodes = this.generateTableCodes(tableCount, dayGroup.groupNumber);
            console.log(`Generating ${tableCount} tables for day group ${dayGroup.groupNumber} (ID: ${dayGroup.id}) in gender-filtered mode`);
            console.log(`Table codes generated: ${tableCodes.join(", ")}`);
            // Create all tables first
            const dayGroupTables = [];
            for (let i = 0; i < tableCount; i++) {
                try {
                    console.log(`Creating table ${tableCodes[i]} (${i + 1}/${tableCount})...`);
                    // Create table
                    const table = await prisma.programTable.create({
                        data: {
                            programId,
                            dayGroupId: dayGroup.id,
                            tableCode: tableCodes[i],
                            tableNumber: i + 1,
                        },
                    });
                    console.log(`Table created with ID: ${table.id}`);
                    dayGroupTables.push(table);
                    allTables.push(table);
                }
                catch (error) {
                    console.error(`Error creating table ${tableCodes[i]} in gender-filtered mode:`, error);
                    throw error;
                }
            }
            // Create days and cells for each table
            for (let tableIndex = 0; tableIndex < tableCount; tableIndex++) {
                const table = dayGroupTables[tableIndex];
                console.log(`Creating days for table ${table.tableCode}...`);
                // Create days for this table
                const tableDays = [];
                for (const day of dayGroup.days) {
                    console.log(`Creating day ${day} for table ${table.tableCode}...`);
                    const tableDay = await prisma.programTableDay.create({
                        data: {
                            tableId: table.id,
                            day,
                            capacity: 30,
                            bookedSeats: 0,
                            availableSeats: 30,
                        },
                    });
                    console.log(`TableDay created with ID: ${tableDay.id}`);
                    tableDays.push({ day, tableDay });
                }
                // Create cells for each day using the fixed pattern
                for (let dayIndex = 0; dayIndex < tableDays.length; dayIndex++) {
                    const { day, tableDay } = tableDays[dayIndex];
                    console.log(`Creating cells for ${day} in table ${table.tableCode} (index ${tableIndex})...`);
                    // Get the pattern for this table and day
                    const pattern = fixedPatterns[tableIndex][dayIndex];
                    console.log(`Using pattern: [${pattern.join(", ")}]`);
                    // Create cells according to the pattern
                    await this.createGenderFilteredTableCellsStrict(prisma, tableDay.id, orderedSubjects, pattern, hallClassesMap, programGender);
                }
                console.log(`Completed table ${table.tableCode}`);
            }
        }
        console.log(`END: generateTablesGenderFiltered method with ${allTables.length} tables created`);
        return allTables;
    }
    /**
     * Strict implementation for creating cells for gender-filtered mode
     * This ensures that per-slot subjects always use the correct classes based on position
     */
    async createGenderFilteredTableCellsStrict(prisma, tableDayId, orderedSubjects, pattern, hallClassesMap, programGender) {
        console.log(`START: createGenderFilteredTableCellsStrict for tableDay ${tableDayId}`);
        // Track created cells for logging
        let createdCellCount = 0;
        // Fixed time slots - ALWAYS use in this exact order
        const timeSlots = [1, 2, 3, 4];
        console.log(`Using fixed time slots: ${timeSlots.join(", ")}`);
        // Create cells according to the pattern
        for (let i = 0; i < pattern.length; i++) {
            // Get the time slot (class number) for this position
            const classNumber = timeSlots[i];
            // Get the subject index from the pattern
            const subjectIndex = pattern[i];
            if (subjectIndex >= orderedSubjects.length ||
                !orderedSubjects[subjectIndex]) {
                console.log(`Skipping: No subject assigned to position ${subjectIndex}`);
                continue;
            }
            // Get the hall subject
            const hallSubject = orderedSubjects[subjectIndex];
            const hallId = hallSubject.hallId;
            // Get the hall classes for this hall
            const hallClasses = hallClassesMap[hallId] || [];
            // Find the appropriate class
            let hallClass = hallClasses.find((c) => c.classNumber === classNumber);
            // If no exact match, find closest alternative
            if (!hallClass && hallClasses.length > 0) {
                // Get all classes for this hall matching the program gender
                const matchingClasses = hallClasses.filter((c) => {
                    // For regular halls or if no gender specified on class, accept any class
                    if (c.gender === undefined || c.gender === null) {
                        return true;
                    }
                    // For per-slot halls, only accept classes matching program gender
                    return c.gender === programGender;
                });
                if (matchingClasses.length > 0) {
                    // Sort by absolute difference from target class number
                    matchingClasses.sort((a, b) => Math.abs(a.classNumber - classNumber) -
                        Math.abs(b.classNumber - classNumber));
                    hallClass = matchingClasses[0];
                    console.log(`Using alternative class ${hallClass.classNumber} for hall ${hallId}`);
                }
            }
            if (!hallClass) {
                console.log(`Skipping: No suitable class found for hall ${hallId}`);
                continue;
            }
            console.log(`Creating cell for subject ${subjectIndex} in time slot ${classNumber} with hall class ${hallClass.id} (${hallClass.classNumber})`);
            // Create the cell
            await prisma.programTableCell.create({
                data: {
                    tableDayId,
                    hallSubjectId: hallSubject.id,
                    hallClassId: hallClass.id,
                },
            });
            createdCellCount++;
        }
        console.log(`Created ${createdCellCount} cells for tableDay ${tableDayId}`);
        console.log(`END: createGenderFilteredTableCellsStrict`);
    }
};
exports.EntertainmentProgramController = EntertainmentProgramController;
exports.EntertainmentProgramController = EntertainmentProgramController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IEntertainmentProgramService")),
    __metadata("design:paramtypes", [Object])
], EntertainmentProgramController);
//# sourceMappingURL=entertainment-program.controller.js.map