"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingController = void 0;
const tsyringe_1 = require("tsyringe");
const client_1 = require("@prisma/client");
const index_1 = require("@/infrastructure/database/index");
const controller_wrappers_1 = require("@/api/middlewares/controller-wrappers");
let BookingController = class BookingController {
    constructor() {
        this.getAllBookings = async (req, res) => {
            try {
                const { bookingType, page, limit } = req.query;
                const pageNumber = page ? Number(page) : 1;
                const limitNumber = limit ? Number(limit) : 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build where condition
                const where = {};
                if (bookingType) {
                    where.bookingType = bookingType;
                }
                // Execute the queries directly using prisma
                const [bookings, total] = await Promise.all([
                    index_1.prismaService.prisma.booking.findMany({
                        where,
                        skip,
                        take: limitNumber,
                        orderBy: { createdAt: "desc" },
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true,
                                    phoneNumber: true,
                                },
                            },
                            program: true,
                            bookingStudents: {
                                include: {
                                    student: true,
                                },
                            },
                            bookingSubjects: {
                                include: {
                                    subject: true,
                                },
                            },
                            bookingFriends: true,
                            educationScheduleReservation: {
                                select: {
                                    id: true,
                                    teacher: {
                                        select: {
                                            id: true,
                                            teacherId: true,
                                            name: true,
                                            nameAr: true,
                                            civilId: true,
                                            phoneNumber: true,
                                            email: true,
                                            specialization: true,
                                            educationType: true,
                                        },
                                    },
                                },
                            },
                        },
                    }),
                    index_1.prismaService.prisma.booking.count({ where }),
                ]);
                const totalPages = Math.ceil(total / limitNumber);
                res.status(200).json({
                    success: true,
                    message: "Bookings retrieved successfully",
                    data: bookings,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages,
                    },
                });
            }
            catch (error) {
                console.log(error);
                res.status(500).json({
                    success: false,
                    message: "Failed to retrieve bookings",
                    error: "error.message",
                });
            }
        };
        this.getReservationSchedule = async (req, res) => {
            try {
                const { reservationId } = req.params;
                const reservation = await index_1.prismaService.prisma.educationScheduleReservation.findUnique({
                    where: {
                        id: reservationId,
                    },
                    include: {
                        booking: {
                            select: {
                                id: true,
                                bookingType: true,
                                educationType: true,
                                grade: true,
                                totalAmount: true,
                                bookingStatus: true,
                                paymentStatus: true,
                            },
                        },
                        teacher: {
                            select: {
                                id: true,
                                teacherId: true,
                                name: true,
                                nameAr: true,
                                civilId: true,
                                phoneNumber: true,
                                email: true,
                                specialization: true,
                                educationType: true,
                            },
                        },
                        semester: {
                            select: {
                                id: true,
                                startDate: true,
                                endDate: true,
                            },
                        },
                        students: {
                            include: {
                                student: {
                                    select: {
                                        id: true,
                                        studentName: true,
                                        civilId: true,
                                        grade: true,
                                        phoneNumber: true,
                                    },
                                },
                            },
                        },
                        classes: {
                            include: {
                                subject: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                            },
                            orderBy: [{ day: "asc" }, { startTime: "asc" }],
                        },
                    },
                });
                if (!reservation) {
                    res.status(404).json({
                        success: false,
                        message: "Reservation not found",
                    });
                    return;
                }
                // Group classes by subject for better readability
                const scheduleBySubject = reservation.classes.reduce((acc, cls) => {
                    const subjectId = cls.subjectId;
                    if (!acc[subjectId]) {
                        acc[subjectId] = {
                            subject: cls.subject,
                            totalClasses: cls.totalClassesForSubject,
                            classes: [],
                        };
                    }
                    acc[subjectId].classes.push({
                        classNumber: cls.classNumber,
                        day: cls.day,
                        startTime: cls.startTime,
                        endTime: cls.endTime,
                    });
                    return acc;
                }, {});
                res.status(200).json({
                    success: true,
                    message: "Reservation schedule retrieved successfully",
                    data: {
                        reservationId: reservation.id,
                        booking: reservation.booking,
                        teacher: reservation.teacher,
                        semester: reservation.semester,
                        students: reservation.students.map((s) => s.student),
                        schedule: Object.values(scheduleBySubject),
                    },
                });
            }
            catch (error) {
                console.log(error);
                res.status(500).json({
                    success: false,
                    message: "Failed to retrieve reservation schedule",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        };
        this.deleteBooking = async (req, res) => {
            try {
                const { id } = req.params;
                // Check if booking exists
                const booking = await index_1.prismaService.prisma.booking.findUnique({
                    where: { id },
                });
                if (!booking) {
                    res.status(404).json({
                        success: false,
                        message: "Booking not found",
                    });
                    return;
                }
                // Delete the booking
                await index_1.prismaService.prisma.booking.delete({
                    where: { id },
                });
                res.status(200).json({
                    success: true,
                    message: "Booking deleted successfully",
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: "Failed to delete booking",
                    error: "error.message",
                });
            }
        };
        this.findTeachersWithAvailability = async (req, res) => {
            try {
                const { bookingId } = req.params;
                const { excludeTeachers, minExperience, maxResults } = req.query;
                // Convert query parameters
                const excludeTeacherIds = excludeTeachers
                    ? Array.isArray(excludeTeachers)
                        ? excludeTeachers
                        : [excludeTeachers]
                    : [];
                const minYearsExperience = minExperience
                    ? parseInt(minExperience)
                    : 0;
                const resultsLimit = maxResults
                    ? parseInt(maxResults)
                    : undefined;
                // 1. Validate and get the booking with its subjects
                const booking = await index_1.prismaService.prisma.booking.findUnique({
                    where: {
                        id: bookingId,
                    },
                    include: {
                        bookingSubjects: {
                            include: {
                                subject: true,
                            },
                        },
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                phoneNumber: true,
                            },
                        },
                    },
                });
                if (!booking) {
                    res.status(404).json({
                        success: false,
                        message: "Booking not found or cancelled",
                    });
                    return;
                }
                // 2. Extract booked subject IDs and grade
                const bookedSubjectIds = booking.bookingSubjects.map((bs) => bs.subjectId);
                const grade = booking.grade;
                if (bookedSubjectIds.length === 0) {
                    res.status(400).json({
                        success: false,
                        message: "No subjects found in this booking",
                    });
                    return;
                }
                // 3. Find teachers who can teach these subjects at the specified grade
                const teacherMatches = await index_1.prismaService.prisma.teacherSubjectGrade.findMany({
                    where: {
                        subjectId: { in: bookedSubjectIds },
                        grade: grade,
                        teacher: {
                            isActive: true,
                            educationType: booking.educationType,
                            yearsOfExperience: { gte: minYearsExperience },
                        },
                    },
                    include: {
                        teacher: {
                            include: {
                                teacherAvailability: {
                                    include: {
                                        semester: true,
                                    },
                                    orderBy: [{ day: "asc" }, { startTime: "asc" }],
                                },
                                teacherSubjectGrades: {
                                    where: {
                                        subjectId: { in: bookedSubjectIds },
                                        grade: grade,
                                    },
                                    include: {
                                        subject: true,
                                    },
                                },
                                zones: {
                                    include: {
                                        zoneAssignmentGroup: {
                                            include: {
                                                assignments: {
                                                    include: {
                                                        zone: true,
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        subject: true,
                    },
                });
                if (teacherMatches.length === 0) {
                    res.status(404).json({
                        success: false,
                        message: "No matching teachers found for the specified subjects and grade",
                    });
                    return;
                }
                // 4. Group by teacher and count matching subjects to find best match
                const teacherMatchMap = teacherMatches.reduce((acc, match) => {
                    const teacherId = match.teacherId;
                    if (!acc[teacherId]) {
                        acc[teacherId] = {
                            teacher: match.teacher,
                            matchingSubjects: [match.subject],
                            subjectCount: 1,
                        };
                    }
                    else {
                        // Only add the subject if it's not already in the array
                        if (!acc[teacherId].matchingSubjects.some((s) => s.id === match.subjectId)) {
                            acc[teacherId].matchingSubjects.push(match.subject);
                            acc[teacherId].subjectCount += 1;
                        }
                    }
                    return acc;
                }, {});
                // 5. Convert to array and sort by number of matching subjects (descending)
                let sortedTeachers = Object.values(teacherMatchMap).sort((a, b) => b.subjectCount - a.subjectCount);
                // Apply limit if specified
                if (resultsLimit && resultsLimit > 0) {
                    sortedTeachers = sortedTeachers.slice(0, resultsLimit);
                }
                // 6. Format the response with teacher availability including detailed schedule by day
                const teachersWithDetailedAvailability = sortedTeachers.map((match) => {
                    const { teacher } = match;
                    // Format pricing for matching subjects
                    const subjectPricing = teacher.teacherSubjectGrades.map((tsg) => ({
                        subjectId: tsg.subject.id,
                        subjectName: tsg.subject.name,
                        price: tsg.price,
                    }));
                    // Group availability by day for detailed view
                    const availabilityByDay = teacher.teacherAvailability.reduce((acc, avail) => {
                        if (!acc[avail.day]) {
                            acc[avail.day] = [];
                        }
                        // Add current date to determine if this slot is in the future
                        const now = new Date();
                        const isAvailableNow = new Date(avail.semester.startDate) <= now &&
                            new Date(avail.semester.endDate) >= now;
                        acc[avail.day].push({
                            id: avail.id,
                            startTime: avail.startTime,
                            endTime: avail.endTime,
                            semesterStartDate: avail.semester.startDate,
                            semesterEndDate: avail.semester.endDate,
                            semesterName: avail.semester.nameEn,
                            isAvailableNow,
                        });
                        return acc;
                    }, {});
                    // Also provide flat list of availability for convenience
                    const availabilityList = teacher.teacherAvailability.map((avail) => {
                        // Add current date to determine if this slot is in the future
                        const now = new Date();
                        const isAvailableNow = new Date(avail.semester.startDate) <= now &&
                            new Date(avail.semester.endDate) >= now;
                        return {
                            id: avail.id,
                            day: avail.day,
                            startTime: avail.startTime,
                            endTime: avail.endTime,
                            semesterStartDate: avail.semester.startDate,
                            semesterEndDate: avail.semester.endDate,
                            semesterName: avail.semester.nameEn,
                            isAvailableNow,
                        };
                    });
                    // Extract teacher's zones for location matching
                    const teacherZones = teacher.zones.flatMap((zone) => zone.zoneAssignmentGroup.assignments.map((assignment) => ({
                        zoneId: assignment.zone.id,
                        zoneName: assignment.zone.name,
                    })));
                    return {
                        teacherId: teacher.id,
                        name: teacher.name,
                        nameAr: teacher.nameAr,
                        phoneNumber: teacher.phoneNumber,
                        educationType: teacher.educationType,
                        specialization: teacher.specialization,
                        academicDegree: teacher.academicDegree,
                        yearsOfExperience: teacher.yearsOfExperience,
                        ownsCar: teacher.ownsCar,
                        matchingSubjectsCount: match.subjectCount,
                        matchedSubjectsPercentage: (match.subjectCount / bookedSubjectIds.length) * 100,
                        teacherZones,
                        matchingSubjects: match.matchingSubjects.map((s) => ({
                            id: s.id,
                            name: s.name,
                        })),
                        // Both availability formats
                        availabilityList: availabilityList,
                        availabilityByDay: availabilityByDay,
                        subjectPricing: subjectPricing,
                    };
                });
                res.status(200).json({
                    success: true,
                    message: "Teachers with availability found successfully",
                    data: teachersWithDetailedAvailability,
                    bookingDetails: {
                        id: booking.id,
                        grade: booking.grade,
                        educationType: booking.educationType,
                        userDetails: booking.user,
                        subjects: booking.bookingSubjects.map((bs) => ({
                            id: bs.subject.id,
                            name: bs.subject.name,
                            numberOfClasses: bs.numberOfClasses,
                            pricePerClass: bs.pricePerClass,
                            subTotal: bs.subTotal,
                        })),
                    },
                });
            }
            catch (error) {
                console.error("Error finding teachers with availability:", error);
                res.status(500).json({
                    success: false,
                    message: "Failed to find teachers with availability",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        };
        this.createEntertainmentBooking = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            var _a, _b;
            console.log("req.user.id", (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId);
            try {
                const { branchId, ageGroup, gender, programId, programGroupId, bookingType, quantity, startDate, studentIds, } = req.body;
                // Get userId from authenticated user
                const userId = (_b = req.user) === null || _b === void 0 ? void 0 : _b.userId;
                // Check if userId is undefined
                if (!userId) {
                    res.status(401).json({
                        success: false,
                        message: "User authentication required",
                    });
                    return;
                }
                // 1. Validate required fields
                if (!branchId ||
                    !ageGroup ||
                    !gender ||
                    !programId ||
                    !programGroupId ||
                    !bookingType ||
                    !quantity ||
                    !startDate ||
                    !studentIds) {
                    res.status(400).json({
                        success: false,
                        message: "Missing required fields for entertainment booking",
                    });
                    return;
                }
                // 3. Validate that the entertainment program exists
                const program = await index_1.prismaService.prisma.entertainmentProgram.findUnique({
                    where: {
                        id: programId,
                        isActive: true,
                    },
                });
                if (!program) {
                    res.status(404).json({
                        success: false,
                        message: "Entertainment program not found or inactive",
                    });
                    return;
                }
                // 4. Validate the program group exists and belongs to the program
                const programGroup = await index_1.prismaService.prisma.programGroup.findFirst({
                    where: {
                        id: programGroupId,
                        programId: programId,
                    },
                });
                if (!programGroup) {
                    res.status(404).json({
                        success: false,
                        message: "Program group not found or doesn't belong to the selected program",
                    });
                    return;
                }
                // 5. Get the price based on booking type
                let unitPrice;
                switch (bookingType) {
                    case "DAY":
                        unitPrice = program.dayPrice;
                        break;
                    case "WEEK":
                        unitPrice = program.weekPrice;
                        break;
                    case "MONTH":
                        unitPrice = program.monthPrice;
                        break;
                    default:
                        res.status(400).json({
                            success: false,
                            message: "Invalid booking type",
                        });
                        return;
                }
                if (!unitPrice) {
                    res.status(400).json({
                        success: false,
                        message: `This program doesn't support ${bookingType.toLowerCase()} bookings`,
                    });
                    return;
                }
                // 6. Calculate the total amount
                const totalAmount = unitPrice.mul(quantity);
                // 7. Calculate the end date based on booking type and quantity
                const startDateObj = new Date(startDate);
                let endDateObj = new Date(startDateObj);
                switch (bookingType) {
                    case "DAY":
                        endDateObj.setDate(startDateObj.getDate() + quantity);
                        break;
                    case "WEEK":
                        endDateObj.setDate(startDateObj.getDate() + quantity * 7);
                        break;
                    case "MONTH":
                        endDateObj.setMonth(startDateObj.getMonth() + quantity);
                        break;
                }
                // 8. Validate students
                const students = await index_1.prismaService.prisma.student.findMany({
                    where: {
                        id: { in: studentIds },
                        userId: userId,
                    },
                });
                if (students.length !== studentIds.length) {
                    res.status(400).json({
                        success: false,
                        message: "One or more students not found or don't belong to this user",
                    });
                    return;
                }
                // 9. Create the booking with a transaction
                const booking = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // Create the booking with the non-null userId
                    const newBooking = await prisma.entertainmentBooking.create({
                        data: {
                            userId,
                            branchId,
                            ageGroup,
                            gender,
                            programId,
                            programGroupId,
                            bookingType,
                            quantity,
                            unitPrice,
                            totalAmount,
                            startDate: startDateObj,
                            endDate: endDateObj,
                            bookingStatus: "PENDING",
                            paymentStatus: "UNPAID",
                        },
                    });
                    // Add students to the booking
                    await Promise.all(studentIds.map((studentId) => prisma.entertainmentBookingStudent.create({
                        data: {
                            bookingId: newBooking.id,
                            studentId,
                        },
                    })));
                    return newBooking;
                });
                // 10. Get program subject assignments with related data
                const programSubjectAssignments = await index_1.prismaService.prisma.programSubjectAssignment.findMany({
                    where: {
                        programId: programId,
                    },
                    include: {
                        entertainmentSubject: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        hallClass: {
                            select: {
                                id: true,
                                timeFrom: true,
                                timeTo: true,
                            },
                        },
                    },
                    orderBy: {
                        day: "asc",
                    },
                });
                // Convert DayOfWeek enum to string day names
                const getDayName = (day) => {
                    const dayNames = [
                        "Sunday",
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                    ];
                    return dayNames[day - 1] || `Day ${day}`;
                };
                // Group the assignments by day
                const scheduleByDay = programSubjectAssignments.reduce((acc, assignment) => {
                    const dayName = getDayName(assignment.day);
                    if (!acc[dayName]) {
                        acc[dayName] = [];
                    }
                    acc[dayName].push({
                        subjectId: assignment.entertainmentSubject.id,
                        subjectName: assignment.entertainmentSubject.name,
                        timeFrom: assignment.hallClass.timeFrom,
                        timeTo: assignment.hallClass.timeTo,
                    });
                    return acc;
                }, {});
                // Format the schedule into an array for the response
                const schedule = Object.entries(scheduleByDay).map(([day, subjects]) => ({
                    day,
                    subjects,
                }));
                res.status(201).json({
                    success: true,
                    message: "Entertainment booking created successfully",
                    data: {
                        bookingId: booking.id,
                        totalAmount: booking.totalAmount,
                        startDate: booking.startDate,
                        endDate: booking.endDate,
                        bookingStatus: booking.bookingStatus,
                        paymentStatus: booking.paymentStatus,
                        schedule,
                    },
                });
            }
            catch (error) {
                console.error("Error creating entertainment booking:", error);
                res.status(500).json({
                    success: false,
                    message: "Failed to create entertainment booking",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        });
        this.addToCart = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            var _a;
            try {
                const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
                if (!userId) {
                    return res.status(401).json({
                        success: false,
                        message: "User authentication required",
                    });
                }
                const { programId, programType, quantity, bookingType, startDate, studentIds, entertainmentBookingId, } = req.body;
                // Validate program exists based on programType
                let program;
                let unitPrice;
                if (programType === "ENTERTAINMENT") {
                    program = await index_1.prismaService.prisma.entertainmentProgram.findUnique({
                        where: {
                            id: programId,
                            isActive: true,
                        },
                        include: {
                            hall: true,
                        },
                    });
                    // Get unit price based on booking type
                    switch (bookingType) {
                        case "DAY":
                            unitPrice = program === null || program === void 0 ? void 0 : program.dayPrice;
                            break;
                        case "WEEK":
                            unitPrice = program === null || program === void 0 ? void 0 : program.weekPrice;
                            break;
                        case "MONTH":
                            unitPrice = program === null || program === void 0 ? void 0 : program.monthPrice;
                            break;
                    }
                    // If entertainmentBookingId is provided, verify it exists and belongs to this user
                    if (entertainmentBookingId) {
                        const booking = await index_1.prismaService.prisma.entertainmentBooking.findUnique({
                            where: {
                                id: entertainmentBookingId,
                                userId: userId,
                            },
                        });
                        if (!booking) {
                            return res.status(404).json({
                                success: false,
                                message: "Entertainment booking not found or doesn't belong to this user",
                            });
                        }
                    }
                }
                else {
                    program = await index_1.prismaService.prisma.program.findUnique({
                        where: {
                            id: programId,
                            isActive: true,
                        },
                        include: {
                            hall: true,
                        },
                    });
                    // For education programs, you might have different pricing logic
                    unitPrice = program === null || program === void 0 ? void 0 : program.price;
                }
                if (!program) {
                    return res.status(404).json({
                        success: false,
                        message: `${programType.toLowerCase()} program not found or inactive`,
                    });
                }
                if (!unitPrice) {
                    return res.status(400).json({
                        success: false,
                        message: `This program doesn't support ${bookingType.toLowerCase()} bookings`,
                    });
                }
                // Validate students
                const students = await index_1.prismaService.prisma.student.findMany({
                    where: {
                        id: { in: studentIds },
                        userId: userId,
                    },
                });
                if (students.length !== studentIds.length) {
                    return res.status(400).json({
                        success: false,
                        message: "One or more students not found or don't belong to this user",
                    });
                }
                // Calculate total price
                const totalPrice = unitPrice.mul(quantity);
                // Find or create user's cart
                let cart = await index_1.prismaService.prisma.cart.findFirst({
                    where: { userId },
                });
                if (!cart) {
                    cart = await index_1.prismaService.prisma.cart.create({
                        data: { userId },
                    });
                }
                // Add item to cart
                const cartItem = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // Create cart item
                    const cartItemData = {
                        cartId: cart.id,
                        programId,
                        programType,
                        quantity,
                        bookingType,
                        unitPrice,
                        totalPrice,
                        startDate: new Date(startDate),
                    };
                    // Add entertainment booking reference if provided
                    if (entertainmentBookingId) {
                        cartItemData.entertainmentBookingId = entertainmentBookingId;
                    }
                    const newCartItem = await prisma.cartItem.create({
                        data: cartItemData,
                    });
                    // Add students to cart item
                    await Promise.all(studentIds.map((studentId) => prisma.cartItemStudent.create({
                        data: {
                            cartItemId: newCartItem.id,
                            studentId,
                        },
                    })));
                    return newCartItem;
                });
                return res.status(201).json({
                    success: true,
                    message: "Item added to cart successfully",
                    data: {
                        cartItemId: cartItem.id,
                        programId,
                        programType,
                        quantity,
                        bookingType,
                        unitPrice,
                        totalPrice,
                        entertainmentBookingId: cartItem.entertainmentBookingId || null,
                    },
                });
            }
            catch (error) {
                console.error("Error adding item to cart:", error);
                return res.status(500).json({
                    success: false,
                    message: "Failed to add item to cart",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        });
        this.getCart = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            var _a;
            try {
                const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
                if (!userId) {
                    return res.status(401).json({
                        success: false,
                        message: "User authentication required",
                    });
                }
                // Find user's cart
                const cart = await index_1.prismaService.prisma.cart.findFirst({
                    where: { userId },
                    include: {
                        items: {
                            include: {
                                students: {
                                    include: {
                                        student: true, // Include all student fields instead of selecting specific ones
                                    },
                                },
                                entertainmentBooking: true, // Include booking reference
                            },
                        },
                    },
                });
                if (!cart || cart.items.length === 0) {
                    return res.status(200).json({
                        success: true,
                        message: "Cart is empty",
                        data: {
                            items: [],
                            totalItems: 0,
                            totalAmount: 0,
                        },
                    });
                }
                // Fetch program details for all cart items
                const cartItemsWithDetails = await Promise.all(cart.items.map(async (item) => {
                    var _a, _b;
                    let programDetails = null;
                    if (item.programType === "ENTERTAINMENT") {
                        // For entertainment programs
                        const program = await index_1.prismaService.prisma.entertainmentProgram.findUnique({
                            where: { id: item.programId },
                            include: {
                                hall: true,
                            },
                        });
                        // Just use the image directly from the program
                        const programImage = (program === null || program === void 0 ? void 0 : program.image) || null;
                        if (program) {
                            programDetails = {
                                id: program.id,
                                name: program.name,
                                description: program.description || "",
                                image: programImage,
                                branchId: program.branchId,
                                hallId: program.hallId,
                                hallName: ((_a = program.hall) === null || _a === void 0 ? void 0 : _a.name) || null,
                            };
                        }
                    }
                    else {
                        // For education programs
                        const program = await index_1.prismaService.prisma.program.findUnique({
                            where: { id: item.programId },
                            include: {
                                hall: true,
                            },
                        });
                        // For education programs we'll just use null for now
                        const programImage = null;
                        if (program) {
                            programDetails = {
                                id: program.id,
                                name: program.name,
                                description: program.description || "",
                                image: programImage,
                                branchId: program.branchId,
                                hallId: program.hallId,
                                hallName: ((_b = program.hall) === null || _b === void 0 ? void 0 : _b.name) || null,
                            };
                        }
                    }
                    // Calculate end date based on booking type and quantity
                    const startDate = new Date(item.startDate);
                    let endDate = new Date(startDate);
                    switch (item.bookingType) {
                        case "DAY":
                            endDate.setDate(startDate.getDate() + item.quantity);
                            break;
                        case "WEEK":
                            endDate.setDate(startDate.getDate() + item.quantity * 7);
                            break;
                        case "MONTH":
                            endDate.setMonth(startDate.getMonth() + item.quantity);
                            break;
                    }
                    return {
                        id: item.id,
                        programId: item.programId,
                        programType: item.programType,
                        program: programDetails,
                        quantity: item.quantity,
                        bookingType: item.bookingType,
                        unitPrice: item.unitPrice,
                        totalPrice: item.totalPrice,
                        startDate: item.startDate,
                        endDate,
                        entertainmentBookingId: item.entertainmentBookingId || null,
                        students: item.students.map((s) => ({
                            id: s.student.id,
                            name: s.student.name || s.student.studentName, // Use studentName as fallback
                        })),
                    };
                }));
                // Calculate cart totals
                const totalItems = cartItemsWithDetails.length;
                // Calculate total without using Decimal
                const totalAmount = cartItemsWithDetails.reduce((sum, item) => sum + Number(item.totalPrice), 0);
                return res.status(200).json({
                    success: true,
                    message: "Cart retrieved successfully",
                    data: {
                        items: cartItemsWithDetails,
                        totalItems,
                        totalAmount,
                    },
                });
            }
            catch (error) {
                console.error("Error retrieving cart:", error);
                return res.status(500).json({
                    success: false,
                    message: "Failed to retrieve cart",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        });
        this.removeFromCart = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            var _a;
            try {
                const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
                if (!userId) {
                    return res.status(401).json({
                        success: false,
                        message: "User authentication required",
                    });
                }
                const { cartItemId } = req.params;
                if (!cartItemId) {
                    return res.status(400).json({
                        success: false,
                        message: "Cart item ID is required",
                    });
                }
                // Find the user's cart
                const cart = await index_1.prismaService.prisma.cart.findFirst({
                    where: { userId },
                    include: {
                        items: {
                            where: { id: cartItemId },
                        },
                    },
                });
                if (!cart) {
                    return res.status(404).json({
                        success: false,
                        message: "Cart not found",
                    });
                }
                // Check if the cart item exists and belongs to the user's cart
                if (cart.items.length === 0) {
                    return res.status(404).json({
                        success: false,
                        message: "Cart item not found or doesn't belong to your cart",
                    });
                }
                // Delete the cart item and its associations in a transaction
                await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // First delete the related student associations
                    await prisma.cartItemStudent.deleteMany({
                        where: { cartItemId },
                    });
                    // Then delete the cart item
                    await prisma.cartItem.delete({
                        where: { id: cartItemId },
                    });
                });
                return res.status(200).json({
                    success: true,
                    message: "Item removed from cart successfully",
                });
            }
            catch (error) {
                console.error("Error removing item from cart:", error);
                return res.status(500).json({
                    success: false,
                    message: "Failed to remove item from cart",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        });
        this.processCartPayment = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            //   try {
            //     const userId = req.user?.userId;
            //     if (!userId) {
            //       return res.status(401).json({
            //         success: false,
            //         message: "User authentication required",
            //       });
            //     }
            //     const { currency = "KWD", paymentMethod } = req.body;
            //     // Find user's cart with items
            //     const cart = await prismaService.prisma.cart.findFirst({
            //       where: { userId },
            //       include: {
            //         items: {
            //           include: {
            //             students: {
            //               include: {
            //                 student: true,
            //               },
            //             },
            //             entertainmentBooking: true,
            //             regularBooking: true,
            //           },
            //         },
            //         user: {
            //           select: {
            //             id: true,
            //             name: true,
            //             email: true,
            //             phoneNumber: true,
            //           },
            //         },
            //       },
            //     });
            //     if (!cart || cart.items.length === 0) {
            //       return res.status(400).json({
            //         success: false,
            //         message: "Cart is empty",
            //       });
            //     }
            //     // Calculate total amount
            //     const totalAmount = cart.items.reduce(
            //       (sum, item) => sum + Number(item.totalPrice),
            //       0
            //     );
            //     // Generate payment reference ID
            //     const paymentRefId = `PAY-${Date.now()}-${Math.floor(
            //       Math.random() * 1000
            //     )}`;
            //     // Base URL for success and failure redirects
            //     const baseUrl = process.env.BASE_URL || `https://${req.get("host")}`;
            //     // Create success and failure URLs
            //     // Include cart ID and payment reference for verification
            //     const successUrl = `${baseUrl}/api/payments/success?ref=${paymentRefId}&cartId=${cart.id}`;
            //     const failureUrl = `${baseUrl}/api/payments/failure?ref=${paymentRefId}&cartId=${cart.id}`;
            //     // Prepare items data for UPayments
            //     const paymentItems = await Promise.all(
            //       cart.items.map(async (item) => {
            //         let programName = "Program";
            //         let programDescription = "Education/Entertainment Program";
            //         // Get program details based on program type
            //         if (item.programType === "ENTERTAINMENT") {
            //           const program =
            //             await prismaService.prisma.entertainmentProgram.findUnique({
            //               where: { id: item.programId },
            //             });
            //           if (program) {
            //             programName = program.name;
            //             programDescription = `Entertainment Program: ${program.name}`;
            //           }
            //         } else {
            //           const program = await prismaService.prisma.program.findUnique({
            //             where: { id: item.programId },
            //           });
            //           if (program) {
            //             programName = program.name;
            //             programDescription = `Education Program: ${program.name}`;
            //           }
            //         }
            //         return {
            //           name: programName,
            //           description: programDescription.substring(0, 250), // Limit description length
            //           price: Number(item.unitPrice),
            //           quantity: item.quantity,
            //         };
            //       })
            //     );
            //     // Create a temporary payment record to track this transaction
            //     await prismaService.prisma.payment.create({
            //       data: {
            //         userId,
            //         amount: totalAmount,
            //         currency,
            //         paymentMethod: "UPAYMENTS",
            //         transactionId: paymentRefId,
            //         status: "UNPAID", // Will be updated when payment is completed
            //       },
            //     });
            //     // Call the Payment Service to initialize UPayments transaction
            //     const paymentService = new PaymentService();
            //     const paymentUrl = await paymentService.processPayment({
            //       totalAmount,
            //       user: {
            //         name: cart.user.name || "User",
            //         email: cart.user.email || `user-${userId}@example.com`,
            //       },
            //       items: paymentItems,
            //       successUrl,
            //       failureUrl,
            //       currency,
            //     });
            //     return res.status(200).json({
            //       success: true,
            //       message: "Payment initiated successfully",
            //       data: {
            //         paymentUrl,
            //         transactionId: paymentRefId,
            //         totalAmount,
            //         currency,
            //       },
            //     });
            //   } catch (error) {
            //     console.error("Error initiating payment:", error);
            //     return res.status(500).json({
            //       success: false,
            //       message: "Failed to initiate payment",
            //       error: error instanceof Error ? error.message : "Unknown error",
            //     });
            //   }
            // });
            // handlePaymentSuccess = async (req: Request, res: Response): Promise<void> => {
            //   try {
            //     const paymentResult = req.query;
            //     console.log("Payment success callback received:", paymentResult);
            //     // Extract parameters from query
            //     const { ref, cartId, payment_id, result, tran_id, auth } = req.query;
            //     // Validate that this is a valid payment
            //     if (result !== "CAPTURED") {
            //       res.status(400).json({
            //         success: false,
            //         message: "Payment was not captured successfully",
            //       });
            //       return;
            //     }
            //     // Find the payment record
            //     const payment = await prismaService.prisma.payment.findFirst({
            //       where: {
            //         transactionId: ref as string,
            //       },
            //     });
            //     if (!payment) {
            //       res.status(404).json({
            //         success: false,
            //         message: "Payment record not found",
            //       });
            //       return;
            //     }
            //     // Update payment status and add UPayments details
            //     await prismaService.prisma.payment.update({
            //       where: { id: payment.id },
            //       data: {
            //         status: "PAID",
            //         // Store UPayments transaction details
            //         transactionId: (tran_id as string) || payment.transactionId,
            //       },
            //     });
            //     // Update related bookings if needed
            //     // This would depend on your application flow
            //     // Return simple success response
            //     res.status(200).json({
            //       success: true,
            //       message: "Payment completed successfully",
            //     });
            //   } catch (error) {
            //     console.error("Error handling payment success:", error);
            //     res.status(500).json({
            //       success: false,
            //       message: "Failed to process payment success",
            //       error: error instanceof Error ? error.message : "Unknown error",
            //     });
            //   }
            // };
            // handlePaymentFailure = async (req: Request, res: Response): Promise<void> => {
            //   try {
            //     const paymentResult = req.query;
            //     console.log("Payment failure callback received:", paymentResult);
            //     // Extract reference from query
            //     const { ref } = req.query;
            //     // Update the payment record to show failure
            //     if (ref) {
            //       await prismaService.prisma.payment.updateMany({
            //         where: {
            //           transactionId: ref as string,
            //         },
            //         data: {
            //           status: "FAILED",
            //         },
            //       });
            //     }
            //     // Return simple response
            //     res.status(200).json({
            //       success: false,
            //       message: "Payment was not completed",
            //     });
            //   } catch (error) {
            //     console.error("Error handling payment failure:", error);
            //     res.status(500).json({
            //       success: false,
            //       message: "Failed to process payment failure",
            //       error: error instanceof Error ? error.message : "Unknown error",
            // });
            // }
        });
        this.getEntertainmentBookings = async (req, res) => {
            try {
                // Parse pagination parameters
                const page = parseInt(req.query.page || "1");
                const limit = parseInt(req.query.limit || "10");
                const skip = (page - 1) * limit;
                // Parse filter parameters
                const bookingStatus = req.query.bookingStatus;
                const paymentStatus = req.query.paymentStatus;
                const programId = req.query.programId;
                const branchId = req.query.branchId;
                const startDate = req.query.startDate
                    ? new Date(req.query.startDate)
                    : undefined;
                const endDate = req.query.endDate
                    ? new Date(req.query.endDate)
                    : undefined;
                // Build where clause based on filters
                const where = {};
                if (bookingStatus)
                    where.bookingStatus = bookingStatus;
                if (paymentStatus)
                    where.paymentStatus = paymentStatus;
                if (programId)
                    where.programId = programId;
                if (branchId)
                    where.branchId = branchId;
                // Date range filter
                if (startDate && endDate) {
                    where.startDate = { gte: startDate, lte: endDate };
                }
                else if (startDate) {
                    where.startDate = { gte: startDate };
                }
                else if (endDate) {
                    where.startDate = { lte: endDate };
                }
                // Count total bookings matching the criteria (for pagination)
                const totalBookings = await index_1.prismaService.prisma.entertainmentBooking.count({
                    where,
                });
                const totalPages = Math.ceil(totalBookings / limit);
                // Fetch bookings with related data
                const bookings = await index_1.prismaService.prisma.entertainmentBooking.findMany({
                    where,
                    skip,
                    take: limit,
                    orderBy: { createdAt: "desc" },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                                address: true,
                                branchId: true,
                            },
                        },
                        program: {
                            select: {
                                id: true,
                                name: true,
                                ageGroup: true,
                                image: true,
                                illustration: true,
                                hall: {
                                    select: {
                                        id: true,
                                        name: true,
                                        hallNo: true,
                                    },
                                },
                            },
                        },
                        programGroup: {
                            select: {
                                id: true,
                                name: true,
                                days: true,
                            },
                        },
                        students: {
                            include: {
                                student: true,
                            },
                        },
                    },
                });
                // Format the response data
                const formattedBookings = bookings.map((booking) => ({
                    id: booking.id,
                    bookingStatus: booking.bookingStatus,
                    paymentStatus: booking.paymentStatus,
                    bookingType: booking.bookingType,
                    quantity: booking.quantity,
                    unitPrice: booking.unitPrice,
                    totalAmount: booking.totalAmount,
                    startDate: booking.startDate,
                    endDate: booking.endDate,
                    createdAt: booking.createdAt,
                    branch: booking.branch,
                    program: {
                        id: booking.program.id,
                        name: booking.program.name,
                        ageGroup: booking.program.ageGroup,
                        image: booking.program.image,
                        illustration: booking.program.illustration,
                        hall: booking.program.hall,
                    },
                    programGroup: {
                        id: booking.programGroup.id,
                        name: booking.programGroup.name,
                        days: booking.programGroup.days,
                    },
                    students: booking.students.map((s) => ({
                        id: s.student.id,
                        name: s.student.studentName,
                        civilId: s.student.civilId,
                        grade: s.student.grade,
                        gender: s.student.gender,
                    })),
                }));
                return res.status(200).json({
                    success: true,
                    message: "Entertainment bookings retrieved successfully",
                    data: {
                        bookings: formattedBookings,
                        pagination: {
                            totalItems: totalBookings,
                            totalPages,
                            currentPage: page,
                            itemsPerPage: limit,
                            hasNextPage: page < totalPages,
                            hasPreviousPage: page > 1,
                        },
                    },
                });
            }
            catch (error) {
                console.error("Error retrieving entertainment bookings:", error);
                return res.status(500).json({
                    success: false,
                    message: "Failed to retrieve entertainment bookings",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        };
        this.getBranchesWithEntertainmentHalls = async (req, res) => {
            try {
                // Parse pagination parameters
                const page = parseInt(req.query.page || "1");
                const limit = parseInt(req.query.limit || "10");
                const skip = (page - 1) * limit;
                // Get branches that have halls with ENTERTAINMENT program type
                const branches = await index_1.prismaService.prisma.branch.findMany({
                    where: {
                        Hall: {
                            some: {
                                programType: "ENTERTAINMENT",
                                isActive: true,
                            },
                        },
                        isActive: true,
                    },
                    skip,
                    take: limit,
                    orderBy: { name: "asc" },
                    select: {
                        id: true,
                        name: true,
                        branchId: true,
                        branchNo: true,
                        address: true,
                        phoneNumber: true,
                        Hall: {
                            where: {
                                programType: "ENTERTAINMENT",
                                isActive: true,
                            },
                            select: {
                                id: true,
                                name: true,
                                hallNo: true,
                                gender: true,
                                timeFrom: true,
                                timeTo: true,
                                capacity: true,
                                classification: true,
                                status: true,
                            },
                        },
                    },
                });
                // Count total branches matching the criteria (for pagination)
                const totalBranches = await index_1.prismaService.prisma.branch.count({
                    where: {
                        Hall: {
                            some: {
                                programType: "ENTERTAINMENT",
                                isActive: true,
                            },
                        },
                        isActive: true,
                    },
                });
                const totalPages = Math.ceil(totalBranches / limit);
                return res.status(200).json({
                    success: true,
                    message: "Branches with entertainment halls retrieved successfully",
                    data: {
                        branches,
                        pagination: {
                            totalItems: totalBranches,
                            totalPages,
                            currentPage: page,
                            itemsPerPage: limit,
                            hasNextPage: page < totalPages,
                            hasPreviousPage: page > 1,
                        },
                    },
                });
            }
            catch (error) {
                console.error("Error retrieving branches with entertainment halls:", error);
                return res.status(500).json({
                    success: false,
                    message: "Failed to retrieve branches with entertainment halls",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        };
        // getBranchEntertainmentPrograms = async (req: any, res: any) => {
        //   try {
        //     const { branchId } = req.params;
        //     if (!branchId) {
        //       return res.status(400).json({
        //         success: false,
        //         message: "Branch ID is required",
        //       });
        //     }
        //     // Parse pagination parameters
        //     const page = parseInt(req.query.page || "1");
        //     const limit = parseInt(req.query.limit || "10");
        //     const skip = (page - 1) * limit;
        //     // Get entertainment programs for the specified branch
        //     const programs = await prismaService.prisma.entertainmentProgram.findMany(
        //       {
        //         where: {
        //           branchId: branchId,
        //           isActive: true,
        //         },
        //         skip,
        //         take: limit,
        //         orderBy: { createdAt: "desc" },
        //         include: {
        //           hall: {
        //             select: {
        //               id: true,
        //               name: true,
        //               hallNo: true,
        //               gender: true,
        //               timeFrom: true,
        //               timeTo: true,
        //             },
        //           },
        //           programGroups: {
        //             select: {
        //               id: true,
        //               name: true,
        //               days: true,
        //             },
        //           },
        //           programSubjects: {
        //             include: {
        //               entertainmentSubject: true,
        //               hallClass: true,
        //             },
        //           },
        //         },
        //       }
        //     );
        //     // Count total programs matching the criteria (for pagination)
        //     const totalPrograms =
        //       await prismaService.prisma.entertainmentProgram.count({
        //         where: {
        //           branchId: branchId,
        //           isActive: true,
        //         },
        //       });
        //     const totalPages = Math.ceil(totalPrograms / limit);
        //     // Format the response data
        //     const formattedPrograms = programs.map((program) => ({
        //       id: program.id,
        //       name: program.name,
        //       ageGroup: program.ageGroup,
        //       illustration: program.illustration,
        //       image: program.image,
        //       startDate: program.startDate,
        //       endDate: program.endDate,
        //       dayPrice: program.dayPrice,
        //       weekPrice: program.weekPrice,
        //       monthPrice: program.monthPrice,
        //       hall: program.hall,
        //       programGroups: program.programGroups.map((group) => ({
        //         id: group.id,
        //         name: group.name,
        //         days: group.days,
        //       })),
        //       subjects: program.programSubjects.map((ps) => ({
        //         id: ps.entertainmentSubject.id,
        //         name: ps.entertainmentSubject.name,
        //         day: ps.day,
        //         hallClass: {
        //           id: ps.hallClass.id,
        //           classNumber: ps.hallClass.classNumber,
        //           timeFrom: ps.hallClass.timeFrom,
        //           timeTo: ps.hallClass.timeTo,
        //         },
        //       })),
        //     }));
        //     return res.status(200).json({
        //       success: true,
        //       message: "Branch entertainment programs retrieved successfully",
        //       data: {
        //         programs: formattedPrograms,
        //         pagination: {
        //           totalItems: totalPrograms,
        //           totalPages,
        //           currentPage: page,
        //           itemsPerPage: limit,
        //           hasNextPage: page < totalPages,
        //           hasPreviousPage: page > 1,
        //         },
        //       },
        //     });
        //   } catch (error) {
        //     console.error("Error retrieving branch entertainment programs:", error);
        //     return res.status(500).json({
        //       success: false,
        //       message: "Failed to retrieve branch entertainment programs",
        //       error: error instanceof Error ? error.message : "Unknown error",
        //     });
        //   }
        // };
        this.createProgram = async (req, res) => {
            // Validate input
            const validationErrors = this.validateInput(req.body);
            if (validationErrors.length > 0) {
                throw new Error(JSON.stringify(validationErrors));
            }
            const { name, nameAr, ageGroup, gender, illustration, image, branchId, hallId, startDate, endDate, dayPrice, weekPrice, monthPrice, dayGroups, hallSubjects, } = req.body;
            try {
                // Use Prisma transaction for atomicity
                await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    console.log("Creating entertainment program...");
                    // 1. Create the program
                    const program = await prisma.entertainmentProgram.create({
                        data: {
                            name,
                            nameAr,
                            ageGroup,
                            gender,
                            illustration,
                            image,
                            branchId,
                            hallId,
                            startDate,
                            endDate,
                            dayPrice: dayPrice ? new client_1.Prisma.Decimal(dayPrice) : null,
                            weekPrice: weekPrice ? new client_1.Prisma.Decimal(weekPrice) : null,
                            monthPrice: monthPrice ? new client_1.Prisma.Decimal(monthPrice) : null,
                            isActive: true,
                        },
                    });
                    console.log(`Program created with ID: ${program.id}`);
                    // 2. Create program hall-subject assignments
                    const hallSubjectPromises = hallSubjects.map(({ hallId, subjectId }) => prisma.programHallSubject.create({
                        data: {
                            programId: program.id,
                            hallId,
                            subjectId,
                        },
                    }));
                    const createdHallSubjects = await Promise.all(hallSubjectPromises);
                    console.log(`Created ${createdHallSubjects.length} hall-subject assignments`);
                    // 3. Create day groups
                    const dayGroupPromises = dayGroups.map(({ groupNumber, days }) => prisma.programDayGroup.create({
                        data: {
                            programId: program.id,
                            groupNumber,
                            days,
                        },
                    }));
                    const createdDayGroups = await Promise.all(dayGroupPromises);
                    console.log(`Created ${createdDayGroups.length} day groups`);
                    // 4. Generate tables for each day group
                    const tables = await this.generateTables(prisma, program.id, createdDayGroups, createdHallSubjects);
                    console.log(`Generated ${tables.length} tables`);
                    // 5. Generate student groups and their rotation pattern
                    await this.generateStudentGroups(prisma, program.id, tables);
                    console.log("Generated student groups and rotation patterns");
                    return program;
                });
                return res.status(200).json({
                    success: true,
                    message: "Entertainment program created successfully",
                });
            }
            catch (error) {
                console.error("Error creating entertainment program:", error);
                throw error;
            }
        };
    }
    /**
     * Validate the input data
     */
    validateInput(input) {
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
        return errors;
    }
    /**
     * Generate tables for each day group
     */
    async generateTables(prisma, programId, dayGroups, hallSubjects) {
        const allTables = [];
        // Generate tables for each day group based on the number of hall-subject assignments
        for (const dayGroup of dayGroups) {
            const tableCount = hallSubjects.length;
            const tableCodes = this.generateTableCodes(tableCount);
            console.log(`Generating ${tableCount} tables for day group ${dayGroup.groupNumber}`);
            for (let i = 0; i < tableCount; i++) {
                try {
                    // Create table
                    const table = await prisma.programTable.create({
                        data: {
                            programId,
                            dayGroupId: dayGroup.id,
                            tableCode: tableCodes[i],
                            tableNumber: i + 1,
                        },
                    });
                    allTables.push(table);
                    // Create table days for each day in the group
                    for (const day of dayGroup.days) {
                        const tableDay = await prisma.programTableDay.create({
                            data: {
                                tableId: table.id,
                                day,
                                capacity: 30,
                                bookedSeats: 0,
                                availableSeats: 30,
                            },
                        });
                        // Create cells for this day
                        await this.createTableCells(prisma, tableDay.id, hallSubjects, i, // table index
                        day, dayGroup.days.indexOf(day) // day index within group
                        );
                    }
                }
                catch (error) {
                    console.error(`Error creating table ${tableCodes[i]}:`, error);
                    throw error;
                }
            }
        }
        return allTables;
    }
    /**
     * Create cells for a table day with breaks inserted inline
     * by creating a custom "break" hall class for each hall
     */
    async createTableCells(prisma, tableDayId, hallSubjects, tableIndex, day, dayIndex) {
        try {
            // Fetch all halls with their classes
            const hallIds = [...new Set(hallSubjects.map((hs) => hs.hallId))];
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
            // Create or find break classes for each hall
            const breakClasses = {};
            for (const hall of hallsWithClasses) {
                if (hall && hall.hasBreak) {
                    // First check if this hall already has a break class
                    const existingBreakClass = await prisma.hallClass.findFirst({
                        where: {
                            hallId: hall.id,
                            classNumber: -1, // Use -1 to indicate break class
                        },
                    });
                    if (existingBreakClass) {
                        breakClasses[hall.id] = existingBreakClass;
                    }
                    else {
                        // Create a special hall class that represents a break
                        const breakClass = await prisma.hallClass.create({
                            data: {
                                hallId: hall.id,
                                classNumber: -1, // Use -1 to indicate break class
                                timeFrom: "Break", // Descriptive text
                                timeTo: "Break",
                            },
                        });
                        breakClasses[hall.id] = breakClass;
                    }
                }
            }
            // Get hall classes for all halls with proper typing
            const hallClassesByHall = hallsWithClasses.reduce((acc, hall) => {
                if (hall && hall.hallClasses) {
                    acc[hall.id] = hall.hallClasses;
                }
                return acc;
            }, {});
            // Get break information for all halls with proper typing
            const hallBreakInfo = hallsWithClasses.reduce((acc, hall) => {
                if (hall) {
                    acc[hall.id] = {
                        hasBreak: hall.hasBreak || false,
                        breakAfterClass: hall.breakAfterClass || null,
                        breakDuration: hall.breakDuration || null,
                    };
                }
                return acc;
            }, {});
            // Apply rotation pattern for subject placement
            for (let i = 0; i < hallSubjects.length; i++) {
                // Calculate rotated index based on table, day, and interval
                const rotatedIndex = (i + tableIndex + dayIndex) % hallSubjects.length;
                const hallSubject = hallSubjects[rotatedIndex];
                // Get hall classes for this subject's hall
                const hallClasses = hallClassesByHall[hallSubject.hallId] || [];
                // Get break info for this hall
                const breakInfo = hallBreakInfo[hallSubject.hallId];
                const hasBreak = breakInfo && breakInfo.hasBreak;
                const breakAfterClass = (breakInfo === null || breakInfo === void 0 ? void 0 : breakInfo.breakAfterClass) || null;
                const breakClass = breakClasses[hallSubject.hallId];
                // Store the cells in order and create them at once
                const cellsToCreate = [];
                // For each class (interval) in this hall
                for (let j = 0; j < hallClasses.length; j++) {
                    const hallClass = hallClasses[j];
                    // Skip the break class if it's in the normal classes list
                    if (hallClass.classNumber === -1)
                        continue;
                    // Add regular cell
                    cellsToCreate.push({
                        tableDayId,
                        hallSubjectId: hallSubject.id,
                        hallClassId: hallClass.id,
                    });
                    // If this class should be followed by a break, insert a break cell
                    if (hasBreak &&
                        breakClass &&
                        breakAfterClass === hallClass.classNumber) {
                        cellsToCreate.push({
                            tableDayId,
                            hallSubjectId: hallSubject.id,
                            hallClassId: breakClass.id,
                        });
                    }
                }
                // Create all cells in order
                for (const cellData of cellsToCreate) {
                    await prisma.programTableCell.create({
                        data: cellData,
                    });
                }
            }
        }
        catch (error) {
            console.error(`Error creating table cells for day ${day}:`, error);
            throw error;
        }
    }
    /**
     * Generate student groups and their rotation patterns
     */
    async generateStudentGroups(prisma, programId, tables) {
        try {
            // Group tables by day group
            const tablesByDayGroup = this.groupTablesByDayGroup(tables);
            // For each day group, create student groups
            for (const [dayGroupId, dayGroupTables] of Object.entries(tablesByDayGroup)) {
                // Sort tables by tableNumber to ensure consistent ordering
                const sortedTables = [...dayGroupTables].sort((a, b) => a.tableNumber - b.tableNumber);
                // Number of groups equals number of tables
                const groupCount = sortedTables.length;
                console.log(`Generating ${groupCount} student groups for day group ${dayGroupId}`);
                // Create student groups with rotation pattern
                for (let groupNumber = 1; groupNumber <= groupCount; groupNumber++) {
                    // Calculate student ID ranges (30 students per group)
                    const minStudentId = (groupNumber - 1) * 30 + 1;
                    const maxStudentId = groupNumber * 30;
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
                    // Generate rotation pattern for this group
                    // Each group starts at a different position in the rotation
                    // For example, with 4 tables:
                    // Group 1: 0,1,2,3 (A,B,C,D)
                    // Group 2: 1,2,3,0 (B,C,D,A)
                    // Group 3: 2,3,0,1 (C,D,A,B)
                    // Group 4: 3,0,1,2 (D,A,B,C)
                    // Create rotation entries for 4 weeks
                    for (let weekNumber = 1; weekNumber <= 4; weekNumber++) {
                        // Calculate table index with rotation
                        // (groupNumber - 1 + weekNumber - 1) % tableCount
                        // This creates a diagonal pattern in the rotation
                        const tableIndex = (groupNumber - 1 + weekNumber - 1) % groupCount;
                        const tableId = sortedTables[tableIndex].id;
                        await prisma.programTableRotation.create({
                            data: {
                                studentGroupId: studentGroup.id,
                                tableId,
                                weekNumber,
                            },
                        });
                    }
                }
            }
        }
        catch (error) {
            console.error("Error generating student groups:", error);
            throw error;
        }
    }
    /**
     * Helper method to generate A, B, C, ... codes for tables
     */
    generateTableCodes(count) {
        const codes = [];
        for (let i = 0; i < Math.min(count, 26); i++) {
            // ASCII code for 'A' is 65
            codes.push(String.fromCharCode(65 + i));
        }
        return codes;
    }
    /**
     * Group tables by day group
     */
    groupTablesByDayGroup(tables) {
        return tables.reduce((acc, table) => {
            if (!acc[table.dayGroupId]) {
                acc[table.dayGroupId] = [];
            }
            acc[table.dayGroupId].push(table);
            return acc;
        }, {});
    }
};
exports.BookingController = BookingController;
exports.BookingController = BookingController = __decorate([
    (0, tsyringe_1.injectable)()
], BookingController);
//# sourceMappingURL=booking.controller.js.map