"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.messages = void 0;
exports.messages = {
    auth: {
        otp: {
            success: {
                sent: {
                    en: "Verification code sent successfully.",
                    ar: "تم إرسال رمز التحقق بنجاح.",
                },
                verified: {
                    en: "Verification successful.",
                    ar: "تم التحقق بنجاح.",
                },
            },
            errors: {
                invalid: {
                    en: "Invalid verification code. Please try again.",
                    ar: "رمز التحقق غير صالح. يرجى المحاولة مرة أخرى.",
                },
                expired: {
                    en: "Verification code has expired. Please request a new one.",
                    ar: "انتهت صلاحية رمز التحقق. يرجى طلب رمز جديد.",
                },
                tooManyAttempts: {
                    en: "Too many failed attempts. Please request a new code.",
                    ar: "محاولات فاشلة كثيرة. يرجى طلب رمز جديد.",
                },
                alreadyVerified: {
                    en: "This verification code has already been used.",
                    ar: "تم استخدام رمز التحقق هذا بالفعل.",
                },
                generalError: {
                    en: "An error occurred during verification. Please try again.",
                    ar: "حدث خطأ أثناء التحقق. يرجى المحاولة مرة أخرى.",
                },
                tooManyRequests: (params) => ({
                    en: params.minutes < 1
                        ? `Please wait ${params.seconds} seconds before requesting a new code.`
                        : `Please wait ${params.minutes} minute${params.minutes > 1 ? "s" : ""} before requesting a new code.`,
                    ar: params.minutes < 1
                        ? `يرجى الانتظار ${params.seconds} ثانية قبل طلب رمز جديد.`
                        : `يرجى الانتظار ${params.minutes} دقيقة${params.minutes > 1 ? "" : ""} قبل طلب رمز جديد.`,
                }),
                tokenUserMismatch: {
                    en: "Verification failed. Please try again with a valid code.",
                    ar: "فشل التحقق. يرجى المحاولة مرة أخرى باستخدام رمز صالح.",
                },
            },
            validation: {
                phoneNumber: {
                    en: "Please enter a valid phone number.",
                    ar: "يرجى إدخال رقم هاتف صالح.",
                },
                otp: {
                    en: "Please enter the verification code.",
                    ar: "يرجى إدخال رمز التحقق.",
                },
            },
        },
        validation: {
            passwordMismatch: {
                en: "Passwords do not match.",
                ar: "كلمات المرور غير متطابقة.",
            },
            invalidEmail: {
                en: "Please enter a valid email address.",
                ar: "يرجى إدخال عنوان بريد إلكتروني صالح.",
            },
            invalidPassword: {
                en: "Password must be at least 8 characters long and include at least one letter and one number.",
                ar: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل وتتضمن حرفًا واحدًا ورقمًا واحدًا على الأقل.",
            },
            invalidPhoneNumber: {
                en: "Please enter a valid phone number.",
                ar: "يرجى إدخال رقم هاتف صالح.",
            },
            userTypeRequired: {
                en: "User type is required.",
                ar: "نوع المستخدم مطلوب.",
            },
            platformRequired: {
                en: "Platform is required.",
                ar: "المنصة مطلوبة.",
            },
            invalidToken: {
                en: "Invalid token.",
                ar: "رمز غير صالح.",
            },
        },
        errors: {
            accountBanned: {
                en: "Your account has been banned. Please contact support.",
                ar: "تم حظر حسابك. يرجى الاتصال بالدعم.",
            },
            accountSuspended: {
                en: "Your account has been suspended. Please contact support.",
                ar: "تم تعليق حسابك. يرجى الاتصال بالدعم.",
            },
            accountInactive: {
                en: "Your account is inactive. Please contact support.",
                ar: "حسابك غير نشط. يرجى الاتصال بالدعم.",
            },
            phoneNumberExists: {
                en: "This phone number is already registered.",
                ar: "رقم الهاتف هذا مسجل بالفعل.",
            },
            emailExists: {
                en: "This email address is already registered.",
                ar: "عنوان البريد الإلكتروني هذا مسجل بالفعل.",
            },
            invalidCredentials: {
                en: "Invalid credentials. Please try again.",
                ar: "بيانات الاعتماد غير صالحة. يرجى المحاولة مرة أخرى.",
            },
            userNotFound: {
                en: "User not found.",
                ar: "المستخدم غير موجود.",
            },
        },
        success: {
            registered: {
                en: "Account registered successfully.",
                ar: "تم تسجيل الحساب بنجاح.",
            },
            loggedIn: {
                en: "Logged in successfully.",
                ar: "تم تسجيل الدخول بنجاح.",
            },
            passwordReset: {
                en: "Password reset successfully.",
                ar: "تمت إعادة تعيين كلمة المرور بنجاح.",
            },
        },
    },
};
//# sourceMappingURL=authMessages.js.map