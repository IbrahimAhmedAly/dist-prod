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
exports.BookingService = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const booking_repository_1 = require("@/infrastructure/database/repositories/client/booking.repository");
const booking_mapper_1 = require("@/domain/mappers/client/booking.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const program_repository_1 = require("@/infrastructure/database/repositories/program/program.repository");
const subject_repository_1 = require("@/infrastructure/database/repositories/program/subject.repository");
let BookingService = class BookingService {
    constructor(bookingRepository, programRepository, subjectRepository) {
        this.bookingRepository = bookingRepository;
        this.programRepository = programRepository;
        this.subjectRepository = subjectRepository;
    }
    async createBooking(userId, data) {
        // TODO: Implement this method
        //  await this.validateStudentsOwnership(userId, data.studentIds);
        // TODO: Implement this method
        // Validate student grade matches booking grade
        // Perform specific validations based on booking type
        if ("programId" in data) {
            await this.validateKuwaitFoundationBooking(data);
        }
        // Validate pricing calculations
        this.validatePricing(data);
        // Create booking with all relations
        const bookingId = await this.bookingRepository.createBookingWithRelations(userId, data);
        // Return success response
        return booking_mapper_1.BookingMapper.toResponseDto({ id: bookingId }, messages_1.messages.booking.created);
    }
    async inviteFriend(userId, data) {
        // Check if user has already invited a friend for this booking
        const hasInvited = await this.bookingRepository.hasInvitedFriendForBooking(userId, data.bookingId);
        if (hasInvited) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.booking.errors.alreadyInvitedFriend);
        }
        // Verify booking exists and belongs to user
        const booking = await this.bookingRepository.findById(data.bookingId);
        if (!booking || booking.userId !== userId) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.booking.errors.notFound);
        }
        // Create friend invitation
        const bookingFriend = await this.bookingRepository.inviteFriend(userId, data);
        // Return success response
        return booking_mapper_1.BookingMapper.toBookingFriendResponseDto(bookingFriend, messages_1.messages.booking.friendInvited);
    }
    // Validate Kuwait Foundation booking
    async validateKuwaitFoundationBooking(data) {
        const program = await this.programRepository.findById(data.programId);
        if (!program) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.booking.errors.programNotFound);
        }
        // Fix the type mismatch by using type assertion
        // program.type might be ProgramLocationType while data.bookingType is BookingType
        // We need to compare them as strings to avoid the TypeScript error
        if (program.type !== data.bookingType) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.booking.errors.invalidProgramType);
        }
    }
    // Validate pricing calculations
    validatePricing(data) {
        if ("subjects" in data) {
            // Verify each subject's subtotal
            data.subjects.forEach((subject) => {
                const calculatedSubtotal = subject.numberOfClasses * subject.pricePerClass;
                if (Math.abs(calculatedSubtotal - subject.subTotal) > 0.01) {
                    throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.booking.errors.invalidSubjectPricing);
                }
            });
            // Verify total amount
            const calculatedTotal = data.subjects.reduce((sum, subject) => sum + subject.subTotal, 0);
            if (Math.abs(calculatedTotal - data.totalAmount) > 0.01) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.booking.errors.invalidTotalAmount);
            }
        }
    }
    // ############# Generate Schedule Start #############
    // ============================================================================
    // UPDATED SCHEDULING SERVICE
    // ============================================================================
    async generateSchedule(userId, data) {
        var _a;
        try {
            // ========== PHASE 1: Data Collection & Validation ==========
            const booking = await this.bookingRepository.findBookingWithDetails(data.bookingId);
            if (!booking) {
                return this.createErrorResponse("BOOKING_NOT_FOUND", "Booking not found", "The specified booking does not exist");
            }
            // Verify booking belongs to user
            if (booking.userId !== userId) {
                return this.createErrorResponse("UNAUTHORIZED", "Unauthorized access", "You do not have permission to access this booking");
            }
            // Validate booking type
            if (booking.bookingType !== "AT_HOME") {
                return this.createErrorResponse("INVALID_BOOKING_TYPE", "Invalid booking type", "Schedule generation is only available for AT_HOME bookings", `Current booking type: ${booking.bookingType}`);
            }
            // Validate education type and classification
            if (booking.educationType !== "KWT" ||
                booking.programClassification !== "CURRICULUM") {
                return this.createErrorResponse("INVALID_EDUCATION_TYPE", "Invalid education type", "Schedule generation is only available for Kuwait CURRICULUM bookings");
            }
            // Step 2: Validate students have same zone
            const students = booking.bookingStudents.map((bs) => bs.student);
            if (students.length === 0) {
                return this.createErrorResponse("NO_STUDENTS", "No students found", "This booking has no students assigned");
            }
            const studentIds = students.map((s) => s.id);
            // Check if all students have zones
            const studentsWithoutZone = students.filter((s) => !s.zoneId);
            if (studentsWithoutZone.length > 0) {
                return this.createErrorResponse("MISSING_ZONE", "Student zone not specified", "All students must have a zone assigned", `${studentsWithoutZone.length} student(s) without zone`);
            }
            // Validate all students have same zone
            const studentZones = students.map((s) => s.zoneId);
            const uniqueZones = [...new Set(studentZones)];
            if (uniqueZones.length > 1) {
                return this.createErrorResponse("ZONE_MISMATCH", "All students must belong to the same zone", "Students have different zones assigned", {
                    zones: uniqueZones,
                    suggestion: "Please select students from the same zone",
                });
            }
            const studentZoneId = uniqueZones[0];
            const grade = booking.grade;
            // Step 3: Extract subject requirements
            const bookingSubjects = booking.bookingSubjects;
            if (bookingSubjects.length === 0) {
                return this.createErrorResponse("NO_SUBJECTS", "No subjects found", "This booking has no subjects selected");
            }
            const subjectIds = bookingSubjects.map((bs) => bs.subjectId);
            // ========== PHASE 2: Teacher Matching ==========
            let teachers = await this.bookingRepository.findTeachersByZoneAndSubjects(studentZoneId, subjectIds, grade, booking.bookingDate);
            if (teachers.length === 0) {
                return this.createErrorResponse("NO_TEACHER_AVAILABLE", "No teacher available for your selected subjects", `No teacher found matching: Zone, Grade (${grade}), and all selected subjects`, "Please contact support for assistance");
            }
            // Filter out teachers with no availability in active semester
            teachers = teachers.filter((teacher) => teacher.teacherAvailability.length > 0);
            if (teachers.length === 0) {
                return this.createErrorResponse("NO_TEACHER_AVAILABLE", "No teacher available with time slots in the active semester", `Teachers found but no availability during the booking period`, "Please contact support or try a different booking date");
            }
            // NEW: Collect all preferred days from class preferences
            const allPreferredDays = new Set();
            bookingSubjects.forEach((bs) => {
                if (bs.classPreferences && bs.classPreferences.length > 0) {
                    bs.classPreferences.forEach((cp) => {
                        allPreferredDays.add(cp.preferredDay);
                    });
                }
            });
            let selectedTeacher = null;
            const warnings = [];
            // Try to find teacher with preferred days
            if (allPreferredDays.size > 0) {
                const preferredDaysArray = Array.from(allPreferredDays);
                const teachersWithPreferredDays = teachers.filter((teacher) => {
                    const teacherDays = teacher.teacherAvailability.map((ta) => ta.day);
                    return preferredDaysArray.some((day) => teacherDays.includes(day));
                });
                if (teachersWithPreferredDays.length > 0) {
                    selectedTeacher = teachersWithPreferredDays[0];
                }
                else {
                    warnings.push("Some preferred days not available, using next available teacher");
                    selectedTeacher = teachers[0];
                }
            }
            else {
                // No preferred days specified, select first teacher
                selectedTeacher = teachers[0];
            }
            // ========== PHASE 3: Collect Available Time Slots ==========
            const availabilityByDay = this.groupAvailabilityByDay(selectedTeacher.teacherAvailability);
            const semesterId = ((_a = selectedTeacher.teacherAvailability[0]) === null || _a === void 0 ? void 0 : _a.semesterId) || null;
            if (!semesterId) {
                return this.createErrorResponse("NO_SEMESTER", "Semester information missing", "Unable to determine active semester for the booking");
            }
            // Filter out overlapping slots
            const nonOverlappingSlots = this.filterNonOverlappingSlots(availabilityByDay);
            // ========== PHASE 4: Generate PRIMARY Schedule ==========
            const primaryResult = this.generateScheduleForSubjects(bookingSubjects, nonOverlappingSlots, warnings);
            if (!primaryResult.success) {
                return primaryResult;
            }
            const primarySchedule = primaryResult.schedule;
            // ========== PHASE 5: Check for Large Gaps ==========
            const gapIssues = this.detectLargeGaps(primarySchedule);
            // Build teacher info
            const teacherInfo = {
                id: selectedTeacher.id,
                teacherId: selectedTeacher.teacherId,
                name: selectedTeacher.name,
                nameAr: selectedTeacher.nameAr,
                phoneNumber: selectedTeacher.phoneNumber,
                gender: selectedTeacher.gender,
                yearsOfExperience: selectedTeacher.yearsOfExperience,
            };
            // Update booking status to PENDING_SCHEDULE
            await index_1.prismaService.prisma.booking.update({
                where: { id: booking.id },
                data: { bookingStatus: "PENDING_SCHEDULE" },
            });
            // If large gaps detected, generate alternative schedule
            if (gapIssues.length > 0) {
                const alternativeResult = this.generateGapOptimizedSchedule(bookingSubjects, nonOverlappingSlots, []);
                if (!alternativeResult.success) {
                    const daysUsed = [
                        ...new Set(primarySchedule.map((item) => item.day)),
                    ];
                    return {
                        success: true,
                        bookingId: booking.id,
                        semesterId: semesterId,
                        studentIds: studentIds,
                        teacher: teacherInfo,
                        schedule: primarySchedule,
                        summary: {
                            totalClasses: primarySchedule.length,
                            totalSubjects: bookingSubjects.length,
                            daysUsed: daysUsed,
                        },
                        warnings: [...warnings, ...gapIssues],
                    };
                }
                const alternativeSchedule = alternativeResult.schedule;
                const primaryDaysUsed = [
                    ...new Set(primarySchedule.map((item) => item.day)),
                ];
                const alternativeDaysUsed = [
                    ...new Set(alternativeSchedule.map((item) => item.day)),
                ];
                return {
                    success: true,
                    bookingId: booking.id,
                    semesterId: semesterId,
                    studentIds: studentIds,
                    teacher: teacherInfo,
                    primarySchedule: {
                        schedule: primarySchedule,
                        summary: {
                            totalClasses: primarySchedule.length,
                            totalSubjects: bookingSubjects.length,
                            daysUsed: primaryDaysUsed,
                        },
                        issues: gapIssues,
                    },
                    alternativeSchedule: {
                        schedule: alternativeSchedule,
                        summary: {
                            totalClasses: alternativeSchedule.length,
                            totalSubjects: bookingSubjects.length,
                            daysUsed: alternativeDaysUsed,
                        },
                        improvements: alternativeResult.improvements,
                    },
                    recommendation: "We detected large time gaps in the primary schedule. The alternative schedule optimizes class timing for better time management. Please review both options and choose the one that works best for you.",
                };
            }
            // No gaps detected, return single schedule
            const daysUsed = [
                ...new Set(primarySchedule.map((item) => item.day)),
            ];
            return {
                success: true,
                bookingId: booking.id,
                semesterId: semesterId,
                studentIds: studentIds,
                teacher: teacherInfo,
                schedule: primarySchedule,
                summary: {
                    totalClasses: primarySchedule.length,
                    totalSubjects: bookingSubjects.length,
                    daysUsed: daysUsed,
                },
                warnings: warnings,
            };
        }
        catch (error) {
            console.error("Generate schedule error:", error);
            return this.createErrorResponse("INTERNAL_ERROR", "Failed to generate schedule", "An unexpected error occurred while generating the schedule", error instanceof Error ? error.message : "Unknown error");
        }
    }
    // ============================================================================
    // NEW SIMPLIFIED SCHEDULING METHODS
    // ============================================================================
    generateScheduleForSubjects(bookingSubjects, availableSlots, warnings) {
        const schedule = [];
        const usedSlotIds = new Set();
        // Calculate total required slots
        const totalRequiredSlots = bookingSubjects.reduce((sum, subject) => sum + subject.numberOfClasses, 0);
        // Calculate total available slots
        const totalAvailableSlots = Object.values(availableSlots).reduce((sum, slots) => sum + slots.length, 0);
        // Check if we have enough slots
        if (totalAvailableSlots < totalRequiredSlots) {
            return this.createErrorResponse("INSUFFICIENT_AVAILABILITY", "Selected teacher doesn't have enough available time slots", {
                required: totalRequiredSlots,
                available: totalAvailableSlots,
            }, "Try reducing number of classes or contact support");
        }
        // Process each subject
        for (const bookingSubject of bookingSubjects) {
            const subjectSchedule = this.scheduleSubjectWithPreferences(bookingSubject, availableSlots, usedSlotIds, warnings);
            if (!subjectSchedule.success) {
                return subjectSchedule;
            }
            schedule.push(...subjectSchedule.items);
        }
        return {
            success: true,
            schedule: schedule,
        };
    }
    // NEW: Simplified scheduling using class preferences
    scheduleSubjectWithPreferences(bookingSubject, availableSlots, usedSlotIds, warnings) {
        var _a, _b;
        const items = [];
        const numberOfClasses = bookingSubject.numberOfClasses;
        const classPreferences = bookingSubject.classPreferences || [];
        // Get subject name with translation
        const subjectName = bookingSubject.subject.name;
        const subjectNameAr = ((_b = (_a = bookingSubject.subject.SubjectTranslation) === null || _a === void 0 ? void 0 : _a.find((t) => t.languageId === "ar")) === null || _b === void 0 ? void 0 : _b.name) || subjectName;
        // Sort class preferences by classNumber to ensure correct order
        const sortedPreferences = [...classPreferences].sort((a, b) => a.classNumber - b.classNumber);
        // Schedule each class according to its preference
        for (const preference of sortedPreferences) {
            const preferredDay = preference.preferredDay;
            const preferredStartTime = preference.preferredStartTime;
            let assignedSlot = null;
            // Try to find slot matching preferred day
            if (availableSlots[preferredDay]) {
                const availableSlotsOnDay = availableSlots[preferredDay].filter((slot) => !usedSlotIds.has(slot.id));
                if (availableSlotsOnDay.length > 0) {
                    // If preferredStartTime specified, try to match it
                    if (preferredStartTime) {
                        const slotWithPreferredTime = availableSlotsOnDay.find((slot) => slot.startTime === preferredStartTime);
                        if (slotWithPreferredTime) {
                            assignedSlot = slotWithPreferredTime;
                        }
                        else {
                            // Preferred time not available, use first slot on preferred day
                            assignedSlot = availableSlotsOnDay[0];
                            warnings.push(`Preferred time ${preferredStartTime} not available for ${subjectName} class ${preference.classNumber} on ${preferredDay}. Using ${assignedSlot.startTime} instead.`);
                        }
                    }
                    else {
                        // No preferred time, use first available slot on preferred day
                        assignedSlot = availableSlotsOnDay[0];
                    }
                }
            }
            // Fallback: If preferred day not available or has no slots, find any available slot
            if (!assignedSlot) {
                warnings.push(`Preferred day ${preferredDay} not available for ${subjectName} class ${preference.classNumber}. Using alternative day.`);
                // Find first available slot from any day
                let foundSlot = false;
                for (const [day, slots] of Object.entries(availableSlots)) {
                    const availableSlotsOnDay = slots.filter((slot) => !usedSlotIds.has(slot.id));
                    if (availableSlotsOnDay.length > 0) {
                        assignedSlot = availableSlotsOnDay[0];
                        foundSlot = true;
                        break;
                    }
                }
                if (!foundSlot) {
                    return this.createErrorResponse("INSUFFICIENT_SLOTS", `Cannot schedule all classes for ${subjectName}`, {
                        required: numberOfClasses,
                        scheduled: items.length,
                    }, "Teacher doesn't have enough available time slots");
                }
            }
            // Create schedule item
            items.push(this.createScheduleItem(bookingSubject, assignedSlot, preference.classNumber, numberOfClasses, subjectName, subjectNameAr));
            // Mark slot as used
            usedSlotIds.add(assignedSlot.id);
        }
        return {
            success: true,
            items: items,
        };
    }
    // ============================================================================
    // UPDATED GAP-OPTIMIZED SCHEDULE (Uses same new logic)
    // ============================================================================
    generateGapOptimizedSchedule(bookingSubjects, availableSlots, warnings) {
        const schedule = [];
        const usedSlotIds = new Set();
        const improvements = [];
        // Calculate total required slots
        const totalRequiredSlots = bookingSubjects.reduce((sum, subject) => sum + subject.numberOfClasses, 0);
        // Calculate total available slots
        const totalAvailableSlots = Object.values(availableSlots).reduce((sum, slots) => sum + slots.length, 0);
        if (totalAvailableSlots < totalRequiredSlots) {
            return {
                success: false,
                schedule: [],
                improvements: [],
            };
        }
        // Process each subject with gap awareness
        for (const bookingSubject of bookingSubjects) {
            const result = this.scheduleSubjectWithGapAwareness(bookingSubject, availableSlots, usedSlotIds, schedule, improvements);
            if (!result.success) {
                return result;
            }
            schedule.push(...result.items);
        }
        return {
            success: true,
            schedule: schedule,
            improvements: improvements,
        };
    }
    scheduleSubjectWithGapAwareness(bookingSubject, availableSlots, usedSlotIds, currentSchedule, improvements) {
        var _a, _b;
        const items = [];
        const numberOfClasses = bookingSubject.numberOfClasses;
        const classPreferences = bookingSubject.classPreferences || [];
        // Get subject names
        const subjectName = bookingSubject.subject.name;
        const subjectNameAr = ((_b = (_a = bookingSubject.subject.SubjectTranslation) === null || _a === void 0 ? void 0 : _a.find((t) => t.languageId === "ar")) === null || _b === void 0 ? void 0 : _b.name) || subjectName;
        // Sort class preferences by classNumber
        const sortedPreferences = [...classPreferences].sort((a, b) => a.classNumber - b.classNumber);
        // Schedule each class with gap awareness
        for (const preference of sortedPreferences) {
            const preferredDay = preference.preferredDay;
            let assignedSlot = null;
            // Get available slots on preferred day
            if (availableSlots[preferredDay]) {
                const availableSlotsOnDay = availableSlots[preferredDay].filter((slot) => !usedSlotIds.has(slot.id));
                // Try to find slot that doesn't create large gap
                for (const slot of availableSlotsOnDay) {
                    const gapCheck = this.wouldCreateLargeGap(preferredDay, slot, [
                        ...currentSchedule,
                        ...items,
                    ]);
                    if (!gapCheck.wouldCreateGap) {
                        assignedSlot = slot;
                        break;
                    }
                }
                // If all slots on preferred day create gaps, take first one anyway
                if (!assignedSlot && availableSlotsOnDay.length > 0) {
                    assignedSlot = availableSlotsOnDay[0];
                    improvements.push(`Used ${preferredDay} slot for ${subjectName} class ${preference.classNumber} despite potential gap to respect day preference`);
                }
            }
            // Fallback: Find slot from any day that doesn't create gap
            if (!assignedSlot) {
                for (const [day, slots] of Object.entries(availableSlots)) {
                    const availableSlotsOnDay = slots.filter((slot) => !usedSlotIds.has(slot.id));
                    for (const slot of availableSlotsOnDay) {
                        const gapCheck = this.wouldCreateLargeGap(day, slot, [
                            ...currentSchedule,
                            ...items,
                        ]);
                        if (!gapCheck.wouldCreateGap) {
                            assignedSlot = slot;
                            improvements.push(`Avoided gap for ${subjectName} class ${preference.classNumber} by using ${day} instead of ${preferredDay}`);
                            break;
                        }
                    }
                    if (assignedSlot)
                        break;
                }
            }
            // Last resort: Use any available slot
            if (!assignedSlot) {
                for (const [day, slots] of Object.entries(availableSlots)) {
                    const availableSlotsOnDay = slots.filter((slot) => !usedSlotIds.has(slot.id));
                    if (availableSlotsOnDay.length > 0) {
                        assignedSlot = availableSlotsOnDay[0];
                        break;
                    }
                }
            }
            if (!assignedSlot) {
                return {
                    success: false,
                    items: [],
                };
            }
            // Create schedule item
            items.push(this.createScheduleItem(bookingSubject, assignedSlot, preference.classNumber, numberOfClasses, subjectName, subjectNameAr));
            usedSlotIds.add(assignedSlot.id);
        }
        return {
            success: true,
            items: items,
        };
    }
    // ============================================================================
    // HELPER METHODS (UNCHANGED)
    // ============================================================================
    groupAvailabilityByDay(availability) {
        const grouped = {};
        for (const slot of availability) {
            if (!grouped[slot.day]) {
                grouped[slot.day] = [];
            }
            grouped[slot.day].push(slot);
        }
        return grouped;
    }
    filterNonOverlappingSlots(availabilityByDay) {
        const filtered = {};
        for (const [day, slots] of Object.entries(availabilityByDay)) {
            const nonOverlapping = [];
            const sortedSlots = slots.sort((a, b) => {
                return (this.timeToMinutes(a.startTime) - this.timeToMinutes(b.startTime));
            });
            for (const slot of sortedSlots) {
                const hasOverlap = nonOverlapping.some((existingSlot) => this.slotsOverlap(slot, existingSlot));
                if (!hasOverlap) {
                    nonOverlapping.push(slot);
                }
            }
            filtered[day] = nonOverlapping;
        }
        return filtered;
    }
    slotsOverlap(slot1, slot2) {
        const start1 = this.timeToMinutes(slot1.startTime);
        const end1 = this.timeToMinutes(slot1.endTime);
        const start2 = this.timeToMinutes(slot2.startTime);
        const end2 = this.timeToMinutes(slot2.endTime);
        return start1 < end2 && start2 < end1;
    }
    timeToMinutes(time) {
        const [hours, minutes] = time.split(":").map(Number);
        return hours * 60 + minutes;
    }
    calculateDuration(startTime, endTime) {
        const startMinutes = this.timeToMinutes(startTime);
        const endMinutes = this.timeToMinutes(endTime);
        const durationMinutes = endMinutes - startMinutes;
        const hours = Math.floor(durationMinutes / 60);
        const minutes = durationMinutes % 60;
        if (hours === 0) {
            return `${minutes} minutes`;
        }
        else if (minutes === 0) {
            return `${hours} hour${hours > 1 ? "s" : ""}`;
        }
        else {
            return `${hours} hour${hours > 1 ? "s" : ""} ${minutes} minutes`;
        }
    }
    detectLargeGaps(schedule) {
        const issues = [];
        const scheduleByDay = {};
        schedule.forEach((item) => {
            if (!scheduleByDay[item.day]) {
                scheduleByDay[item.day] = [];
            }
            scheduleByDay[item.day].push(item);
        });
        for (const [day, classes] of Object.entries(scheduleByDay)) {
            if (classes.length < 2)
                continue;
            const sorted = classes.sort((a, b) => this.timeToMinutes(a.startTime) - this.timeToMinutes(b.startTime));
            for (let i = 0; i < sorted.length - 1; i++) {
                const current = sorted[i];
                const next = sorted[i + 1];
                const gapMinutes = this.timeToMinutes(next.startTime) -
                    this.timeToMinutes(current.endTime);
                const gapHours = gapMinutes / 60;
                if (gapHours > 2) {
                    issues.push(`Large gap on ${day}: ${gapHours.toFixed(1)} hours between ${current.subjectName} (ends ${current.endTime}) and ${next.subjectName} (starts ${next.startTime})`);
                }
            }
        }
        return issues;
    }
    wouldCreateLargeGap(day, newSlot, currentSchedule) {
        const classesOnThisDay = currentSchedule.filter((item) => item.day === day);
        if (classesOnThisDay.length === 0) {
            return { wouldCreateGap: false };
        }
        for (const existingClass of classesOnThisDay) {
            const gapMinutes = this.calculateGapBetweenSlots(existingClass, newSlot);
            const gapHours = gapMinutes / 60;
            if (gapMinutes > 120) {
                return { wouldCreateGap: true, gapHours };
            }
        }
        return { wouldCreateGap: false };
    }
    calculateGapBetweenSlots(slot1, slot2) {
        const end1 = this.timeToMinutes(slot1.endTime);
        const start1 = this.timeToMinutes(slot1.startTime);
        const end2 = this.timeToMinutes(slot2.endTime);
        const start2 = this.timeToMinutes(slot2.startTime);
        if (end1 <= start2) {
            return start2 - end1;
        }
        else if (end2 <= start1) {
            return start1 - end2;
        }
        else {
            return 0;
        }
    }
    createScheduleItem(bookingSubject, slot, classNumber, totalClasses, subjectName, subjectNameAr) {
        return {
            subjectId: bookingSubject.subjectId,
            subjectName: subjectName,
            subjectNameAr: subjectNameAr,
            classNumber: classNumber,
            totalClassesForSubject: totalClasses,
            day: slot.day,
            startTime: slot.startTime,
            endTime: slot.endTime,
            teacherAvailabilityId: slot.id,
            duration: this.calculateDuration(slot.startTime, slot.endTime),
        };
    }
    createErrorResponse(code, message, details, suggestion) {
        return {
            success: false,
            error: {
                code,
                message,
                details,
                suggestion,
            },
        };
    }
    // ############# Generate Schedule End #############
    // ============================================================================
    // Start Create Reservation Methods
    // ============================================================================
    async confirmScheduleReservation(userId, data) {
        // Validate and get booking
        const booking = await this.validateBookingOwnershipAndStatus(userId, data.bookingId);
        // Validate semester
        const semester = await this.validateSemester(data.semesterId, booking.bookingDate);
        // Validate teacher
        const teacher = await this.validateTeacher(data.teacherId, semester.academicYearId);
        // Validate students
        await this.validateStudents(userId, data.bookingId, data.studentIds);
        // Validate schedule
        await this.validateSchedule(data.bookingId, data.teacherId, data.semesterId, data.schedule);
        // Create reservation
        const reservationId = await this.createReservation(data);
        // Return response
        return this.buildConfirmationResponse(reservationId, data.bookingId, teacher, data.schedule.length, data.studentIds.length);
    }
    // ============================================================================
    // PRIVATE VALIDATION METHODS
    // ============================================================================
    async validateBookingOwnershipAndStatus(userId, bookingId) {
        const booking = await this.bookingRepository.findById(bookingId);
        if (!booking) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.booking.errors.notFound);
        }
        // Check ownership
        if (booking.userId !== userId) {
            throw ApplicationError_1.ApplicationError.Forbidden("Unauthorized: Booking belongs to another user");
        }
        // Check if already confirmed
        const existingReservation = await this.bookingRepository.findReservationByBookingId(bookingId);
        if (existingReservation) {
            throw ApplicationError_1.ApplicationError.BadRequest("Reservation already created for this booking");
        }
        // Validate status
        this.checkBookingStatus(booking.bookingStatus);
        // Validate booking type
        this.checkBookingType(booking);
        return booking;
    }
    checkBookingStatus(status) {
        if (status !== "PENDING_SCHEDULE") {
            const statusMessages = {
                DRAFT: "Cannot confirm: Schedule not generated yet",
                CONFIRMED: "Booking already confirmed",
                ACTIVE: "Booking already active",
                COMPLETED: "Booking already completed",
                CANCELLED: "Booking is cancelled",
                REJECTED: "Schedule was rejected, please generate a new one",
            };
            throw ApplicationError_1.ApplicationError.BadRequest(statusMessages[status] || "Cannot confirm booking in current status");
        }
    }
    checkBookingType(booking) {
        if (booking.bookingType !== "AT_HOME" ||
            booking.educationType !== "KWT" ||
            booking.programClassification !== "CURRICULUM") {
            throw ApplicationError_1.ApplicationError.BadRequest("Reservation only available for Kuwait AT_HOME CURRICULUM bookings");
        }
    }
    async validateSemester(semesterId, bookingDate) {
        const semester = await index_1.prismaService.prisma.academicYearSemester.findUnique({
            where: { id: semesterId },
        });
        if (!semester) {
            throw ApplicationError_1.ApplicationError.NotFound("Semester not found");
        }
        this.checkSemesterNotFinished(semester.endDate);
        this.checkSemesterMatchesBookingDate(semester, bookingDate);
        return semester;
    }
    checkSemesterNotFinished(endDate) {
        const today = new Date();
        if (endDate < today) {
            throw ApplicationError_1.ApplicationError.BadRequest("Cannot create reservation for finished semester");
        }
    }
    checkSemesterMatchesBookingDate(semester, bookingDate) {
        if (bookingDate < semester.startDate || bookingDate > semester.endDate) {
            throw ApplicationError_1.ApplicationError.BadRequest("Semester does not match booking date");
        }
    }
    async validateTeacher(teacherId, semesterAcademicYearId) {
        const teacher = await index_1.prismaService.prisma.teacher.findUnique({
            where: { id: teacherId },
            include: { academicYear: true },
        });
        if (!teacher) {
            throw ApplicationError_1.ApplicationError.NotFound("Teacher not found");
        }
        if (!teacher.isActive) {
            throw ApplicationError_1.ApplicationError.BadRequest("Teacher is no longer active");
        }
        if (teacher.academicYearId !== semesterAcademicYearId) {
            throw ApplicationError_1.ApplicationError.BadRequest("Teacher not assigned to this academic year");
        }
        return teacher;
    }
    async validateStudents(userId, bookingId, studentIds) {
        // Fetch students
        const students = await index_1.prismaService.prisma.student.findMany({
            where: { id: { in: studentIds } },
        });
        if (students.length !== studentIds.length) {
            throw ApplicationError_1.ApplicationError.NotFound("One or more students not found");
        }
        // Check ownership
        this.checkStudentsOwnership(students, userId);
        // Check students match booking
        await this.checkStudentsMatchBooking(bookingId, studentIds);
    }
    checkStudentsOwnership(students, userId) {
        const invalidStudents = students.filter((s) => s.userId !== userId);
        if (invalidStudents.length > 0) {
            throw ApplicationError_1.ApplicationError.Forbidden("Unauthorized: Student belongs to another user");
        }
    }
    async checkStudentsMatchBooking(bookingId, studentIds) {
        const bookingStudents = await index_1.prismaService.prisma.bookingStudent.findMany({
            where: { bookingId },
            select: { studentId: true },
        });
        const bookingStudentIds = bookingStudents.map((bs) => bs.studentId).sort();
        const providedStudentIds = [...studentIds].sort();
        if (JSON.stringify(providedStudentIds) !== JSON.stringify(bookingStudentIds)) {
            throw ApplicationError_1.ApplicationError.BadRequest("Student IDs don't match booking students");
        }
    }
    async validateSchedule(bookingId, teacherId, semesterId, schedule) {
        if (schedule.length === 0) {
            throw ApplicationError_1.ApplicationError.BadRequest("Schedule cannot be empty");
        }
        // Get booking subjects
        const bookingSubjects = await index_1.prismaService.prisma.bookingSubject.findMany({
            where: { bookingId },
            include: { subject: true },
        });
        // Validate each class
        await this.validateScheduleClasses(schedule, bookingSubjects, teacherId, semesterId);
        // Check for duplicates
        this.checkNoDuplicateSlots(schedule);
        // Validate totals and class numbers
        this.validateScheduleConsistency(schedule, bookingSubjects);
    }
    async validateScheduleClasses(schedule, bookingSubjects, teacherId, semesterId) {
        const bookingSubjectIds = bookingSubjects.map((bs) => bs.subjectId);
        for (const classItem of schedule) {
            // Check subject exists in booking
            this.checkSubjectInBooking(classItem.subjectId, bookingSubjectIds, bookingSubjects);
            // Validate availability slot
            await this.validateAvailabilitySlot(classItem.teacherAvailabilityId, teacherId, semesterId, classItem);
        }
    }
    checkSubjectInBooking(subjectId, bookingSubjectIds, bookingSubjects) {
        var _a;
        if (!bookingSubjectIds.includes(subjectId)) {
            const bookingSubject = bookingSubjects.find((bs) => bs.subjectId === subjectId);
            throw ApplicationError_1.ApplicationError.BadRequest(`Subject ${((_a = bookingSubject === null || bookingSubject === void 0 ? void 0 : bookingSubject.subject) === null || _a === void 0 ? void 0 : _a.name) || subjectId} is not part of this booking`);
        }
    }
    async validateAvailabilitySlot(availabilityId, teacherId, semesterId, classItem) {
        const availability = await index_1.prismaService.prisma.teacherAvailability.findUnique({
            where: { id: availabilityId },
        });
        if (!availability) {
            throw ApplicationError_1.ApplicationError.NotFound("Teacher availability slot not found");
        }
        if (availability.teacherId !== teacherId) {
            throw ApplicationError_1.ApplicationError.BadRequest("Availability slot doesn't belong to selected teacher");
        }
        if (availability.semesterId !== semesterId) {
            throw ApplicationError_1.ApplicationError.BadRequest("Availability slot doesn't belong to selected semester");
        }
        this.checkSlotTimeMatches(availability, classItem);
    }
    checkSlotTimeMatches(availability, classItem) {
        if (availability.day !== classItem.day ||
            availability.startTime !== classItem.startTime ||
            availability.endTime !== classItem.endTime) {
            throw ApplicationError_1.ApplicationError.BadRequest("Schedule time doesn't match teacher availability");
        }
    }
    checkNoDuplicateSlots(schedule) {
        const availabilityIds = schedule.map((c) => c.teacherAvailabilityId);
        const uniqueIds = new Set(availabilityIds);
        if (availabilityIds.length !== uniqueIds.size) {
            throw ApplicationError_1.ApplicationError.BadRequest("Cannot use same time slot multiple times");
        }
    }
    validateScheduleConsistency(schedule, bookingSubjects) {
        // Check total count
        const scheduleCount = schedule.length;
        const expectedCount = bookingSubjects.reduce((sum, bs) => sum + bs.numberOfClasses, 0);
        if (scheduleCount !== expectedCount) {
            throw ApplicationError_1.ApplicationError.BadRequest(`Schedule has ${scheduleCount} classes but booking requires ${expectedCount}`);
        }
        // Validate per-subject consistency
        this.validateSubjectClassNumbers(schedule, bookingSubjects);
    }
    validateSubjectClassNumbers(schedule, bookingSubjects) {
        const classesBySubject = this.groupScheduleBySubject(schedule);
        for (const [subjectId, classes] of Object.entries(classesBySubject)) {
            const bookingSubject = bookingSubjects.find((bs) => bs.subjectId === subjectId);
            if (!bookingSubject)
                continue;
            this.checkSubjectTotalMatches(classes, bookingSubject);
            this.checkClassNumberSequence(classes, bookingSubject);
        }
    }
    groupScheduleBySubject(schedule) {
        const grouped = {};
        schedule.forEach((classItem) => {
            if (!grouped[classItem.subjectId]) {
                grouped[classItem.subjectId] = [];
            }
            grouped[classItem.subjectId].push({
                classNumber: classItem.classNumber,
                total: classItem.totalClassesForSubject,
            });
        });
        return grouped;
    }
    checkSubjectTotalMatches(classes, bookingSubject) {
        const totalInSchedule = classes[0].total;
        if (totalInSchedule !== bookingSubject.numberOfClasses) {
            throw ApplicationError_1.ApplicationError.BadRequest(`Total classes for ${bookingSubject.subject.name} doesn't match booking`);
        }
    }
    checkClassNumberSequence(classes, bookingSubject) {
        const classNumbers = classes
            .map((c) => c.classNumber)
            .sort((a, b) => a - b);
        const expectedSequence = Array.from({ length: bookingSubject.numberOfClasses }, (_, i) => i + 1);
        if (JSON.stringify(classNumbers) !== JSON.stringify(expectedSequence)) {
            throw ApplicationError_1.ApplicationError.BadRequest(`Class numbering is invalid for ${bookingSubject.subject.name}`);
        }
    }
    // ============================================================================
    // PRIVATE CREATION METHODS
    // ============================================================================
    async createReservation(data) {
        return await this.bookingRepository.createEducationScheduleReservation({
            bookingId: data.bookingId,
            semesterId: data.semesterId,
            teacherId: data.teacherId,
            studentIds: data.studentIds,
            schedule: data.schedule.map((c) => ({
                subjectId: c.subjectId,
                classNumber: c.classNumber,
                totalClassesForSubject: c.totalClassesForSubject,
                day: c.day,
                startTime: c.startTime,
                endTime: c.endTime,
                teacherAvailabilityId: c.teacherAvailabilityId,
            })),
        });
    }
    buildConfirmationResponse(reservationId, bookingId, teacher, totalClasses, studentsCount) {
        return {
            reservationId,
            bookingId,
            bookingStatus: "CONFIRMED",
            teacher: {
                id: teacher.id,
                name: teacher.name,
                phoneNumber: teacher.phoneNumber,
            },
            totalClasses,
            studentsCount,
            message: "Reservation confirmed successfully",
        };
    }
};
exports.BookingService = BookingService;
exports.BookingService = BookingService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("BookingRepository")),
    __param(1, (0, tsyringe_1.inject)("ProgramRepository")),
    __param(2, (0, tsyringe_1.inject)("SubjectRepository")),
    __metadata("design:paramtypes", [booking_repository_1.BookingRepository,
        program_repository_1.ProgramRepository,
        subject_repository_1.SubjectRepository])
], BookingService);
//# sourceMappingURL=booking.service.js.map