"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvitationStatus = exports.PaymentStatus = exports.BookingStatus = exports.ProgramClassification = exports.EducationType = exports.BookingType = void 0;
var BookingType;
(function (BookingType) {
    BookingType["AT_HOME"] = "AT_HOME";
    BookingType["ONLINE"] = "ONLINE";
    BookingType["AT_CENTER"] = "AT_CENTER";
})(BookingType || (exports.BookingType = BookingType = {}));
var EducationType;
(function (EducationType) {
    EducationType["BRITISH"] = "BRITISH";
    EducationType["AMERICAN"] = "AMERICAN";
    EducationType["KUWAIT"] = "KWT";
})(EducationType || (exports.EducationType = EducationType = {}));
var ProgramClassification;
(function (ProgramClassification) {
    ProgramClassification["FOUNDATION"] = "FOUNDATION";
    ProgramClassification["CURRICULUM"] = "CURRICULUM";
})(ProgramClassification || (exports.ProgramClassification = ProgramClassification = {}));
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "PENDING";
    BookingStatus["CONFIRMED"] = "CONFIRMED";
    BookingStatus["CANCELLED"] = "CANCELLED";
    BookingStatus["COMPLETED"] = "COMPLETED";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["UNPAID"] = "UNPAID";
    PaymentStatus["PAID"] = "PAID";
    PaymentStatus["REFUNDED"] = "REFUNDED";
    PaymentStatus["FAILED"] = "FAILED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var InvitationStatus;
(function (InvitationStatus) {
    InvitationStatus["PENDING"] = "PENDING";
    InvitationStatus["ACCEPTED"] = "ACCEPTED";
    InvitationStatus["DECLINED"] = "DECLINED";
    InvitationStatus["EXPIRED"] = "EXPIRED";
})(InvitationStatus || (exports.InvitationStatus = InvitationStatus = {}));
//# sourceMappingURL=booking.enums.js.map