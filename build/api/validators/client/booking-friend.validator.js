"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inviteFriendSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    bookingIdRequired: getLocalizedMessage(messages_1.messages.booking.validation.bookingIdRequired, lang),
    nameRequired: getLocalizedMessage(messages_1.messages.booking.validation.friendNameRequired, lang),
    civilIdRequired: getLocalizedMessage(messages_1.messages.booking.validation.friendCivilIdRequired, lang),
    civilIdInvalid: getLocalizedMessage(messages_1.messages.booking.validation.friendCivilIdInvalid, lang),
    gradeRequired: getLocalizedMessage(messages_1.messages.booking.validation.friendGradeRequired, lang),
    gradeInvalid: getLocalizedMessage(messages_1.messages.booking.validation.friendGradeInvalid, lang),
    phoneRequired: getLocalizedMessage(messages_1.messages.booking.validation.friendPhoneRequired, lang),
    phoneInvalid: getLocalizedMessage(messages_1.messages.booking.validation.friendPhoneInvalid, lang),
});
const inviteFriendSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        bookingId: zod_1.z.string().uuid({ message: messages.bookingIdRequired }),
        name: zod_1.z.string().min(1, { message: messages.nameRequired }),
        civilId: zod_1.z
            .string()
            .min(8, { message: messages.civilIdInvalid })
            .max(12, { message: messages.civilIdInvalid }),
        grade: zod_1.z
            .number()
            .int()
            .min(1, { message: messages.gradeInvalid })
            .max(12, { message: messages.gradeInvalid }),
        phone: zod_1.z
            .string()
            .min(8, { message: messages.phoneInvalid })
            .max(15, { message: messages.phoneInvalid }),
    })
        .strict(); // Prevent additional properties
};
exports.inviteFriendSchema = inviteFriendSchema;
//# sourceMappingURL=booking-friend.validator.js.map