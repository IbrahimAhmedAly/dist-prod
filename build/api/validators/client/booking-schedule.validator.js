"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateScheduleSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    bookingIdRequired: getLocalizedMessage(messages_1.messages.booking.validation.bookingIdRequired, lang),
    bookingIdInvalid: "Invalid Booking ID",
});
const generateScheduleSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        bookingId: zod_1.z
            .string({
            required_error: validationMessages.bookingIdRequired,
        })
            .uuid({
            message: validationMessages.bookingIdInvalid,
        }),
    });
};
exports.generateScheduleSchema = generateScheduleSchema;
//# sourceMappingURL=booking-schedule.validator.js.map