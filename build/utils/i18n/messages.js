"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.messages = void 0;
exports.messages = {
    organizations: {
        created: {
            en: "Organization created successfully",
            ar: "تم إنشاء المؤسسة بنجاح",
        },
        updated: {
            en: "Organization updated successfully",
            ar: "تم تحديث المؤسسة بنجاح",
        },
        deleted: {
            en: "Organization deleted successfully",
            ar: "تم حذف المؤسسة بنجاح",
        },
        retrieved: {
            en: "Organizations retrieved successfully",
            ar: "تم استرجاع المؤسسات بنجاح",
        },
        errors: {
            notFound: {
                en: "Organization not found",
                ar: "لم يتم العثور على المؤسسة",
            },
            civilIdExists: {
                en: "Organization with this Civil ID already exists",
                ar: "يوجد مؤسسة بنفس الرقم المدني",
            },
            createFailed: {
                en: "Failed to create organization",
                ar: "فشل في إنشاء المؤسسة",
            },
            updateFailed: {
                en: "Failed to update organization",
                ar: "فشل في تحديث المؤسسة",
            },
            deleteFailed: {
                en: "Failed to delete organization",
                ar: "فشل في حذف المؤسسة",
            },
            retrieveFailed: {
                en: "Failed to retrieve organizations",
                ar: "فشل في استرجاع المؤسسات",
            },
        },
        validation: {
            legalName: {
                en: "Legal name is required",
                ar: "الاسم القانوني مطلوب",
            },
            civilId: {
                en: "Civil ID is required",
                ar: "الرقم المدني مطلوب",
            },
            authorizedSignatory: {
                en: "Authorized signatory is required",
                ar: "المفوض بالتوقيع مطلوب",
            },
            establishmentDate: {
                en: "Invalid establishment date",
                ar: "تاريخ التأسيس غير صالح",
            },
            owner: {
                en: "Owner is required",
                ar: "المالك مطلوب",
            },
            address: {
                en: "Address is required",
                ar: "العنوان مطلوب",
            },
            description: {
                en: "Description is required",
                ar: "الوصف مطلوب",
            },
            fieldsOfWork: {
                en: "Fields of work is required",
                ar: "مجالات العمل مطلوبة",
            },
            phoneNumber: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            yearDays: {
                en: "Invalid year days date",
                ar: "تاريخ أيام السنة غير صالح",
            },
            licenseNumber: {
                en: "License number is required",
                ar: "رقم الرخصة مطلوب",
            },
            legalOffice: {
                en: "Legal office is required",
                ar: "المكتب القانوني مطلوب",
            },
        },
    },
    adminUsers: {
        created: {
            en: "Admin user created successfully",
            ar: "تم إنشاء المستخدم المسؤول بنجاح",
        },
        updated: {
            en: "Admin user updated successfully",
            ar: "تم تحديث المستخدم المسؤول بنجاح",
        },
        deleted: {
            en: "Admin user deleted successfully",
            ar: "تم حذف المستخدم المسؤول بنجاح",
        },
        retrieved: {
            en: "Admin user retrieved successfully",
            ar: "تم استرجاع المستخدم المسؤول بنجاح",
        },
        errors: {
            notFound: {
                en: "Admin user not found",
                ar: "لم يتم العثور على المستخدم المسؤول",
            },
            createFailed: {
                en: "Failed to create admin user",
                ar: "فشل في إنشاء المستخدم المسؤول",
            },
            updateFailed: {
                en: "Failed to update admin user",
                ar: "فشل في تحديث المستخدم المسؤول",
            },
            deleteFailed: {
                en: "Failed to delete admin user",
                ar: "فشل في حذف المستخدم المسؤول",
            },
            retrieveFailed: {
                en: "Failed to retrieve admin user",
                ar: "فشل في استرجاع المستخدم المسؤول",
            },
            emailExists: {
                en: "Email already exists",
                ar: "البريد الإلكتروني موجود بالفعل",
            },
            roleNotFound: {
                en: "Role not found",
                ar: "لم يتم العثور على الدور",
            },
        },
        validation: {
            nameRequired: {
                en: "Name is required",
                ar: "الاسم مطلوب",
            },
            emailRequired: {
                en: "Email is required",
                ar: "البريد الإلكتروني مطلوب",
            },
            emailInvalid: {
                en: "Invalid email format",
                ar: "تنسيق البريد الإلكتروني غير صالح",
            },
            passwordRequired: {
                en: "Password is required",
                ar: "كلمة المرور مطلوبة",
            },
            passwordMinLength: {
                en: "Password must be at least 6 characters",
                ar: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل",
            },
            phoneNumberRequired: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            roleIdRequired: {
                en: "Role is required",
                ar: "الدور مطلوب",
            },
        },
    },
    workShifts: {
        created: {
            en: "Work shift created successfully",
            ar: "تم إنشاء نوبة العمل بنجاح",
        },
        updated: {
            en: "Work shift updated successfully",
            ar: "تم تحديث نوبة العمل بنجاح",
        },
        deleted: {
            en: "Work shift deleted successfully",
            ar: "تم حذف نوبة العمل بنجاح",
        },
        retrieved: {
            en: "Work shifts retrieved successfully",
            ar: "تم استرجاع نوبات العمل بنجاح",
        },
        errors: {
            notFound: {
                en: "Work shift not found",
                ar: "لم يتم العثور على نوبة العمل",
            },
            createFailed: {
                en: "Failed to create work shift",
                ar: "فشل في إنشاء نوبة العمل",
            },
            updateFailed: {
                en: "Failed to update work shift",
                ar: "فشل في تحديث نوبة العمل",
            },
            deleteFailed: {
                en: "Failed to delete work shift",
                ar: "فشل في حذف نوبة العمل",
            },
            retrieveFailed: {
                en: "Failed to retrieve work shifts",
                ar: "فشل في استرجاع نوبات العمل",
            },
        },
        validation: {
            name: {
                en: "Work shift name is required",
                ar: "اسم نوبة العمل مطلوب",
            },
            allowanceTime: {
                en: "Allowance time is required",
                ar: "وقت السماح مطلوب",
            },
            timeFrom: {
                en: "Time from is required and must be valid time",
                ar: "وقت البدء مطلوب ويجب أن يكون وقتًا صالحًا",
            },
            timeTo: {
                en: "Time to is required and must be valid time",
                ar: "وقت الانتهاء مطلوب ويجب أن يكون وقتًا صالحًا",
            },
        },
    },
    contractTypes: {
        created: {
            en: "Contract type created successfully",
            ar: "تم إنشاء نوع العقد بنجاح",
        },
        updated: {
            en: "Contract type updated successfully",
            ar: "تم تحديث نوع العقد بنجاح",
        },
        deleted: {
            en: "Contract type deleted successfully",
            ar: "تم حذف نوع العقد بنجاح",
        },
        retrieved: {
            en: "Contract types retrieved successfully",
            ar: "تم استرجاع أنواع العقود بنجاح",
        },
        errors: {
            notFound: {
                en: "Contract type not found",
                ar: "لم يتم العثور على نوع العقد",
            },
            createFailed: {
                en: "Failed to create contract type",
                ar: "فشل في إنشاء نوع العقد",
            },
            updateFailed: {
                en: "Failed to update contract type",
                ar: "فشل في تحديث نوع العقد",
            },
            deleteFailed: {
                en: "Failed to delete contract type",
                ar: "فشل في حذف نوع العقد",
            },
            retrieveFailed: {
                en: "Failed to retrieve contract types",
                ar: "فشل في استرجاع أنواع العقود",
            },
        },
        validation: {
            name: {
                en: "Contract type name is required",
                ar: "اسم نوع العقد مطلوب",
            },
            duration: {
                en: "Contract duration is required",
                ar: "مدة العقد مطلوبة",
            },
            noticePeriod: {
                en: "Notice period must be valid",
                ar: "فترة الإشعار يجب أن تكون صالحة",
            },
        },
    },
    jobTitles: {
        created: {
            en: "Job title created successfully",
            ar: "تم إنشاء المسمى الوظيفي بنجاح",
        },
        updated: {
            en: "Job title updated successfully",
            ar: "تم تحديث المسمى الوظيفي بنجاح",
        },
        deleted: {
            en: "Job title deleted successfully",
            ar: "تم حذف المسمى الوظيفي بنجاح",
        },
        retrieved: {
            en: "Job titles retrieved successfully",
            ar: "تم استرجاع المسميات الوظيفية بنجاح",
        },
        errors: {
            notFound: {
                en: "Job title not found",
                ar: "لم يتم العثور على المسمى الوظيفي",
            },
            createFailed: {
                en: "Failed to create job title",
                ar: "فشل في إنشاء المسمى الوظيفي",
            },
            updateFailed: {
                en: "Failed to update job title",
                ar: "فشل في تحديث المسمى الوظيفي",
            },
            deleteFailed: {
                en: "Failed to delete job title",
                ar: "فشل في حذف المسمى الوظيفي",
            },
            retrieveFailed: {
                en: "Failed to retrieve job titles",
                ar: "فشل في استرجاع المسميات الوظيفية",
            },
        },
        validation: {
            name: {
                en: "Job title name is required",
                ar: "اسم المسمى الوظيفي مطلوب",
            },
            description: {
                en: "Description must be valid",
                ar: "الوصف يجب أن يكون صالحًا",
            },
            color: {
                en: "Please select a valid color",
                ar: "الرجاء اختيار لون صالح",
            },
        },
    },
    departments: {
        created: {
            en: "Department created successfully",
            ar: "تم إنشاء القسم بنجاح",
        },
        updated: {
            en: "Department updated successfully",
            ar: "تم تحديث القسم بنجاح",
        },
        deleted: {
            en: "Department deleted successfully",
            ar: "تم حذف القسم بنجاح",
        },
        retrieved: {
            en: "Departments retrieved successfully",
            ar: "تم استرجاع الأقسام بنجاح",
        },
        errors: {
            notFound: {
                en: "Department not found",
                ar: "لم يتم العثور على القسم",
            },
            createFailed: {
                en: "Failed to create department",
                ar: "فشل في إنشاء القسم",
            },
            updateFailed: {
                en: "Failed to update department",
                ar: "فشل في تحديث القسم",
            },
            deleteFailed: {
                en: "Failed to delete department",
                ar: "فشل في حذف القسم",
            },
            retrieveFailed: {
                en: "Failed to retrieve departments",
                ar: "فشل في استرجاع الأقسام",
            },
            organizationNotFound: {
                en: "Organization not found",
                ar: "لم يتم العثور على المؤسسة",
            },
        },
        validation: {
            name: {
                en: "Department name is required",
                ar: "اسم القسم مطلوب",
            },
            organizationId: {
                en: "Organization ID is required",
                ar: "معرف المؤسسة مطلوب",
            },
            invalidOrganizationId: {
                en: "Invalid organization ID format",
                ar: "تنسيق معرف المؤسسة غير صالح",
            },
        },
    },
    employees: {
        created: {
            en: "Employee created successfully",
            ar: "تم إنشاء الموظف بنجاح",
        },
        updated: {
            en: "Employee updated successfully",
            ar: "تم تحديث بيانات الموظف بنجاح",
        },
        deleted: {
            en: "Employee deleted successfully",
            ar: "تم حذف الموظف بنجاح",
        },
        retrieved: {
            en: "Employees retrieved successfully",
            ar: "تم استرجاع بيانات الموظفين بنجاح",
        },
        errors: {
            notFound: {
                en: "Employee not found",
                ar: "لم يتم العثور على الموظف",
            },
            alreadyExists: {
                en: "Employee already exists",
                ar: "الموظف موجود بالفعل",
            },
            createFailed: {
                en: "Failed to create employee",
                ar: "فشل في إنشاء الموظف",
            },
            updateFailed: {
                en: "Failed to update employee",
                ar: "فشل في تحديث بيانات الموظف",
            },
            deleteFailed: {
                en: "Failed to delete employee",
                ar: "فشل في حذف الموظف",
            },
            retrieveFailed: {
                en: "Failed to retrieve employees",
                ar: "فشل في استرجاع بيانات الموظفين",
            },
            departmentNotFound: {
                en: "Department not found",
                ar: "لم يتم العثور على القسم",
            },
            jobTitleNotFound: {
                en: "Job title not found",
                ar: "لم يتم العثور على المسمى الوظيفي",
            },
            roleNotFound: {
                en: "Role not found",
                ar: "لم يتم العثور على الدور الوظيفي",
            },
            workShiftNotFound: {
                en: "Work shift not found",
                ar: "لم يتم العثور على نوبة العمل",
            },
            contractTypeNotFound: {
                en: "Contract type not found",
                ar: "لم يتم العثور على نوع العقد",
            },
            emailExists: {
                en: "Employee with this email already exists",
                ar: "يوجد موظف بنفس البريد الإلكتروني",
            },
            civilIdExists: {
                en: "Employee with this Civil ID already exists",
                ar: "يوجد موظف بنفس الرقم المدني",
            },
            employeeIdExists: {
                en: "Employee with this ID already exists",
                ar: "يوجد موظف بنفس الرقم الوظيفي",
            },
            branchNotFound: {
                en: "Branch not found",
                ar: "لم يتم العثور على الفرع",
            },
        },
        validation: {
            // Personal Info
            name: {
                en: "Employee name is required",
                ar: "اسم الموظف مطلوب",
            },
            employeeId: {
                en: "Employee ID is required",
                ar: "الرقم الوظيفي مطلوب",
            },
            email: {
                en: "Valid email address is required",
                ar: "البريد الإلكتروني صحيح مطلوب",
            },
            phoneNumber: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            nationality: {
                en: "Nationality is required",
                ar: "الجنسية مطلوبة",
            },
            passportNumber: {
                en: "Passport number is required",
                ar: "رقم جواز السفر مطلوب",
            },
            passportExpiry: {
                en: "Valid passport expiry date is required",
                ar: "تاريخ انتهاء جواز السفر صحيح مطلوب",
            },
            civilId: {
                en: "Civil ID is required",
                ar: "الرقم المدني مطلوب",
            },
            civilIdExpiry: {
                en: "Valid civil ID expiry date is required",
                ar: "تاريخ انتهاء البطاقة المدنية صحيح مطلوب",
            },
            address: {
                en: "Address is required",
                ar: "العنوان مطلوب",
            },
            joiningDate: {
                en: "Valid joining date is required",
                ar: "تاريخ الالتحاق صحيح مطلوب",
            },
            iban: {
                en: "IBAN is required",
                ar: "رقم الحساب البنكي مطلوب",
            },
            photoKey: {
                en: "Employee photo is required",
                ar: "صورة الموظف مطلوبة",
            },
            departmentId: {
                en: "Department is required",
                ar: "القسم مطلوب",
            },
            // Academic Info
            academicDegree: {
                en: "Academic degree is required",
                ar: "الدرجة العلمية مطلوبة",
            },
            specialization: {
                en: "Specialization is required",
                ar: "التخصص مطلوب",
            },
            university: {
                en: "University name is required",
                ar: "اسم الجامعة مطلوب",
            },
            yearsOfExperience: {
                en: "Years of experience is required",
                ar: "سنوات الخبرة مطلوبة",
            },
            licenseExpiry: {
                en: "Valid license expiry date is required",
                ar: "تاريخ انتهاء الترخيص صحيح مطلوب",
            },
            // Files
            fileKey: {
                en: "File is required",
                ar: "الملف مطلوب",
            },
            fileType: {
                en: "Valid file type is required",
                ar: "نوع الملف صحيح مطلوب",
            },
            maxFiles: {
                en: "Maximum 3 files are allowed",
                ar: "الحد الأقصى المسموح به 3 ملفات",
            },
            // Job Info
            salary: {
                en: "Valid salary amount is required",
                ar: "مبلغ الراتب صحيح مطلوب",
            },
            annualVacation: {
                en: "Annual vacation days is required",
                ar: "عدد أيام الإجازة السنوية مطلوب",
            },
            paymentMethod: {
                en: "Payment method is required",
                ar: "طريقة الدفع مطلوبة",
            },
            jobTitleId: {
                en: "Job title is required",
                ar: "المسمى الوظيفي مطلوب",
            },
            roleId: {
                en: "Role is required",
                ar: "الدور الوظيفي مطلوب",
            },
            workShiftId: {
                en: "Work shift is required",
                ar: "نوبة العمل مطلوبة",
            },
            contractTypeId: {
                en: "Contract type is required",
                ar: "نوع العقد مطلوب",
            },
            type: {
                en: "Employee type is required",
                ar: "نوع الموظف مطلوب",
            },
        },
    },
    branches: {
        created: {
            en: "Branch created successfully",
            ar: "تم إنشاء الفرع بنجاح",
        },
        updated: {
            en: "Branch updated successfully",
            ar: "تم تحديث الفرع بنجاح",
        },
        deleted: {
            en: "Branch deleted successfully",
            ar: "تم حذف الفرع بنجاح",
        },
        retrieved: {
            en: "Branches retrieved successfully",
            ar: "تم استرجاع الفروع بنجاح",
        },
        errors: {
            notFound: {
                en: "Branch not found",
                ar: "لم يتم العثور على الفرع",
            },
            createFailed: {
                en: "Failed to create branch",
                ar: "فشل في إنشاء الفرع",
            },
            updateFailed: {
                en: "Failed to update branch",
                ar: "فشل في تحديث الفرع",
            },
            deleteFailed: {
                en: "Failed to delete branch",
                ar: "فشل في حذف الفرع",
            },
            retrieveFailed: {
                en: "Failed to retrieve branches",
                ar: "فشل في استرجاع الفروع",
            },
            organizationNotFound: {
                en: "Organization not found",
                ar: "لم يتم العثور على المؤسسة",
            },
            managerNotFound: {
                en: "Manager not found",
                ar: "لم يتم العثور على المدير",
            },
            workShiftNotFound: {
                en: "Work shift not found",
                ar: "لم يتم العثور على نوبة العمل",
            },
            gatesCountMismatch: {
                en: "Number of gates does not match the provided gates",
                ar: "عدد البوابات لا يتطابق مع البوابات المقدمة",
            },
            branchIdExists: {
                en: "Branch ID already exists",
                ar: "معرف الفرع موجود بالفعل",
            },
        },
        validation: {
            name: {
                en: "Branch name is required",
                ar: "اسم الفرع مطلوب",
            },
            branchId: {
                en: "Branch ID is required",
                ar: "معرف الفرع مطلوب",
            },
            address: {
                en: "Branch address is required",
                ar: "عنوان الفرع مطلوب",
            },
            email: {
                en: "Valid email address is required",
                ar: "البريد الإلكتروني الصحيح مطلوب",
            },
            phoneNumber: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            noOfGates: {
                en: "Number of gates is required",
                ar: "عدد البوابات مطلوب",
            },
            organizationId: {
                en: "Organization is required",
                ar: "المؤسسة مطلوبة",
            },
            managerId: {
                en: "Branch manager is required",
                ar: "مدير الفرع مطلوب",
            },
            workShiftId: {
                en: "Work shift is required",
                ar: "نوبة العمل مطلوبة",
            },
            gateNumber: {
                en: "Gate number is required",
                ar: "رقم البوابة مطلوب",
            },
            gateName: {
                en: "Gate name is required",
                ar: "اسم البوابة مطلوب",
            },
        },
    },
    banners: {
        created: {
            en: "Banner created successfully",
            ar: "تم إنشاء البانر بنجاح",
        },
        updated: {
            en: "Banner updated successfully",
            ar: "تم تحديث البانر بنجاح",
        },
        deleted: {
            en: "Banner deleted successfully",
            ar: "تم حذف البانر بنجاح",
        },
        retrieved: {
            en: "Banners retrieved successfully",
            ar: "تم استرجاع البانرات بنجاح",
        },
        errors: {
            notFound: {
                en: "Banner not found",
                ar: "لم يتم العثور على البانر",
            },
            createFailed: {
                en: "Failed to create banner",
                ar: "فشل في إنشاء البانر",
            },
            updateFailed: {
                en: "Failed to update banner",
                ar: "فشل في تحديث البانر",
            },
            deleteFailed: {
                en: "Failed to delete banner",
                ar: "فشل في حذف البانر",
            },
            retrieveFailed: {
                en: "Failed to retrieve banners",
                ar: "فشل في استرجاع البانرات",
            },
        },
        validation: {
            imageRequired: {
                en: "Banner image is required",
                ar: "صورة البانر مطلوبة",
            },
            invalidUrl: {
                en: "Invalid image URL format",
                ar: "تنسيق رابط الصورة غير صالح",
            },
            minBanners: {
                en: "At least one banner is required",
                ar: "مطلوب بانر واحد على الأقل",
            },
            maxBanners: {
                en: "Maximum number of banners exceeded",
                ar: "تم تجاوز الحد الأقصى للبانرات",
            },
            bannersRequired: {
                en: "Banners array is required",
                ar: "مصفوفة البانرات مطلوبة",
            },
        },
    },
    about: {
        savedOrUpdated: {
            en: "About information updated successfully",
            ar: "تم حفظ أو تحديث معلومات حول بنجاح",
        },
        retrieved: {
            en: "About information retrieved successfully",
            ar: "تم استرجاع معلومات حول بنجاح",
        },
        errors: {
            notFound: {
                en: "About information not found",
                ar: "لم يتم العثور على معلومات حول",
            },
            saveOrUpdateFailed: {
                en: "Failed to update about information",
                ar: "فشل في حفظ أو تحديث معلومات حول",
            },
            retrieveFailed: {
                en: "Failed to retrieve about information",
                ar: "فشل في استرجاع معلومات حول",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            titleRequired: {
                en: "Title is required",
                ar: "العنوان مطلوب",
            },
            titleMaxLength: {
                en: "Title cannot exceed 200 characters",
                ar: "لا يمكن أن يتجاوز العنوان 200 حرف",
            },
            descriptionRequired: {
                en: "Description is required",
                ar: "الوصف مطلوب",
            },
            descriptionMaxLength: {
                en: "Description cannot exceed 2000 characters",
                ar: "لا يمكن أن يتجاوز الوصف 2000 حرف",
            },
            imageRequired: {
                en: "Image is required",
                ar: "الصورة مطلوبة",
            },
            invalidUrl: {
                en: "Invalid image URL format",
                ar: "تنسيق رابط الصورة غير صالح",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationTitleRequired: {
                en: "Title is required for translations",
                ar: "العنوان مطلوب للترجمات",
            },
            translationDescriptionRequired: {
                en: "Description is required for translations",
                ar: "الوصف مطلوب للترجمات",
            },
        },
    },
    gallery: {
        created: {
            en: "Gallery created successfully",
            ar: "تم إنشاء معرض الصور بنجاح",
        },
        updated: {
            en: "Gallery updated successfully",
            ar: "تم تحديث معرض الصور بنجاح",
        },
        deleted: {
            en: "Gallery deleted successfully",
            ar: "تم حذف معرض الصور بنجاح",
        },
        retrieved: {
            en: "Gallery retrieved successfully",
            ar: "تم استرجاع معرض الصور بنجاح",
        },
        errors: {
            notFound: {
                en: "Gallery not found",
                ar: "لم يتم العثور على معرض الصور",
            },
            createFailed: {
                en: "Failed to create gallery",
                ar: "فشل في إنشاء معرض الصور",
            },
            updateFailed: {
                en: "Failed to update gallery",
                ar: "فشل في تحديث معرض الصور",
            },
            deleteFailed: {
                en: "Failed to delete gallery",
                ar: "فشل في حذف معرض الصور",
            },
            retrieveFailed: {
                en: "Failed to retrieve gallery",
                ar: "فشل في استرجاع معرض الصور",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            titleRequired: {
                en: "Title is required",
                ar: "العنوان مطلوب",
            },
            bannerImageRequired: {
                en: "Banner image is required",
                ar: "صورة الغلاف مطلوبة",
            },
            invalidUrl: {
                en: "Invalid image URL format",
                ar: "تنسيق رابط الصورة غير صالح",
            },
            imagesRequired: {
                en: "At least one image is required",
                ar: "مطلوب صورة واحدة على الأقل",
            },
            minImages: {
                en: "At least one image must be provided",
                ar: "يجب توفير صورة واحدة على الأقل",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationTitleRequired: {
                en: "Title is required for translations",
                ar: "العنوان مطلوب للترجمات",
            },
        },
    },
    contact: {
        savedOrUpdated: {
            en: "Contact information updated successfully",
            ar: "تم حفظ أو تحديث معلومات الاتصال بنجاح",
        },
        retrieved: {
            en: "Contact information retrieved successfully",
            ar: "تم استرجاع معلومات الاتصال بنجاح",
        },
        errors: {
            notFound: {
                en: "Contact information not found",
                ar: "لم يتم العثور على معلومات الاتصال",
            },
            saveOrUpdateFailed: {
                en: "Failed to update contact information",
                ar: "فشل في حفظ أو تحديث معلومات الاتصال",
            },
            retrieveFailed: {
                en: "Failed to retrieve contact information",
                ar: "فشل في استرجاع معلومات الاتصال",
            },
        },
        validation: {
            salesEmailRequired: {
                en: "Sales website is required",
                ar: "موقع المبيعات مطلوب",
            },
            supportEmailRequired: {
                en: "Support website is required",
                ar: "موقع الدعم مطلوب",
            },
            callNumberRequired: {
                en: "Call number is required",
                ar: "رقم الاتصال مطلوب",
            },
            locationRequired: {
                en: "Location is required",
                ar: "الموقع مطلوب",
            },
            whatsappNumberRequired: {
                en: "WhatsApp number is required",
                ar: "رقم الواتساب مطلوب",
            },
            dayFromRequired: {
                en: "Starting day is required",
                ar: "يوم البدء مطلوب",
            },
            dayToRequired: {
                en: "Ending day is required",
                ar: "يوم الانتهاء مطلوب",
            },
            timeFromRequired: {
                en: "Opening time is required",
                ar: "وقت الفتح مطلوب",
            },
            timeToRequired: {
                en: "Closing time is required",
                ar: "وقت الإغلاق مطلوب",
            },
            invalidUrl: {
                en: "Invalid URL format",
                ar: "تنسيق الرابط غير صالح",
            },
            invalidPhoneNumber: {
                en: "Invalid phone number format",
                ar: "تنسيق رقم الهاتف غير صالح",
            },
        },
    },
    social: {
        savedOrUpdated: {
            en: "Social links updated successfully",
            ar: "تم حفظ أو تحديث روابط التواصل الاجتماعي بنجاح",
        },
        retrieved: {
            en: "Social links retrieved successfully",
            ar: "تم استرجاع روابط التواصل الاجتماعي بنجاح",
        },
        errors: {
            notFound: {
                en: "Social links not found",
                ar: "لم يتم العثور على روابط التواصل الاجتماعي",
            },
            saveOrUpdateFailed: {
                en: "Failed to update social links",
                ar: "فشل في حفظ أو تحديث روابط التواصل الاجتماعي",
            },
            retrieveFailed: {
                en: "Failed to retrieve social links",
                ar: "فشل في استرجاع روابط التواصل الاجتماعي",
            },
        },
        validation: {
            invalidUrl: {
                en: "Invalid URL format",
                ar: "تنسيق الرابط غير صالح",
            },
            invalidWhatsapp: {
                en: "Invalid WhatsApp number format",
                ar: "تنسيق رقم الواتساب غير صالح",
            },
            invalidEmail: {
                en: "Invalid email format",
                ar: "تنسيق البريد الإلكتروني غير صالح",
            },
        },
    },
    termsConditions: {
        savedOrUpdated: {
            en: "Terms & conditions saved successfully",
            ar: "تم حفظ الشروط والأحكام بنجاح",
        },
        retrieved: {
            en: "Terms & conditions retrieved successfully",
            ar: "تم استرجاع الشروط والأحكام بنجاح",
        },
        errors: {
            notFound: {
                en: "Terms & conditions not found",
                ar: "لم يتم العثور على الشروط والأحكام",
            },
            saveOrUpdateFailed: {
                en: "Failed to save terms & conditions",
                ar: "فشل في حفظ الشروط والأحكام",
            },
            retrieveFailed: {
                en: "Failed to retrieve terms & conditions",
                ar: "فشل في استرجاع الشروط والأحكام",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            titleRequired: {
                en: "Title is required",
                ar: "العنوان مطلوب",
            },
            titleMaxLength: {
                en: "Title cannot exceed 220 characters",
                ar: "لا يمكن أن يتجاوز العنوان 220 حرف",
            },
            descriptionRequired: {
                en: "Description is required",
                ar: "الوصف مطلوب",
            },
            descriptionMaxLength: {
                en: "Description cannot exceed 2000 characters",
                ar: "لا يمكن أن يتجاوز الوصف 2000 حرف",
            },
            imageRequired: {
                en: "Image is required",
                ar: "الصورة مطلوبة",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationTitleRequired: {
                en: "Title is required for translations",
                ar: "العنوان مطلوب للترجمات",
            },
            translationDescriptionRequired: {
                en: "Description is required for translations",
                ar: "الوصف مطلوب للترجمات",
            },
        },
    },
    privacyPolicy: {
        savedOrUpdated: {
            en: "Privacy policy saved successfully",
            ar: "تم حفظ سياسة الخصوصية بنجاح",
        },
        retrieved: {
            en: "Privacy policy retrieved successfully",
            ar: "تم استرجاع سياسة الخصوصية بنجاح",
        },
        errors: {
            notFound: {
                en: "Privacy policy not found",
                ar: "لم يتم العثور على سياسة الخصوصية",
            },
            saveOrUpdateFailed: {
                en: "Failed to save privacy policy",
                ar: "فشل في حفظ سياسة الخصوصية",
            },
            retrieveFailed: {
                en: "Failed to retrieve privacy policy",
                ar: "فشل في استرجاع سياسة الخصوصية",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            titleRequired: {
                en: "Title is required",
                ar: "العنوان مطلوب",
            },
            titleMaxLength: {
                en: "Title cannot exceed 220 characters",
                ar: "لا يمكن أن يتجاوز العنوان 220 حرف",
            },
            descriptionRequired: {
                en: "Description is required",
                ar: "الوصف مطلوب",
            },
            descriptionMaxLength: {
                en: "Description cannot exceed 2000 characters",
                ar: "لا يمكن أن يتجاوز الوصف 2000 حرف",
            },
            imageRequired: {
                en: "Image is required",
                ar: "الصورة مطلوبة",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationTitleRequired: {
                en: "Title is required for translations",
                ar: "العنوان مطلوب للترجمات",
            },
            translationDescriptionRequired: {
                en: "Description is required for translations",
                ar: "الوصف مطلوب للترجمات",
            },
        },
    },
    request: {
        created: {
            en: "Request created successfully",
            ar: "تم إنشاء الطلب بنجاح",
        },
        retrieved: {
            en: "Requests retrieved successfully",
            ar: "تم استرجاع الطلبات بنجاح",
        },
        deleted: {
            en: "Request deleted successfully",
            ar: "تم حذف الطلب بنجاح",
        },
        statusUpdated: {
            en: "Request status updated successfully",
            ar: "تم تحديث حالة الطلب بنجاح",
        },
        errors: {
            createFailed: {
                en: "Failed to create request",
                ar: "فشل في إنشاء الطلب",
            },
            retrieveFailed: {
                en: "Failed to retrieve requests",
                ar: "فشل في استرجاع الطلبات",
            },
            deleteFailed: {
                en: "Failed to delete request",
                ar: "فشل في حذف الطلب",
            },
            updateStatusFailed: {
                en: "Failed to update request status",
                ar: "فشل في تحديث حالة الطلب",
            },
        },
        validation: {
            phoneRequired: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            titleRequired: {
                en: "Title is required",
                ar: "العنوان مطلوب",
            },
            subjectRequired: {
                en: "Subject is required",
                ar: "الموضوع مطلوب",
            },
            typeRequired: {
                en: "Request type is required",
                ar: "نوع الطلب مطلوب",
            },
            invalidPhone: {
                en: "Invalid phone number format",
                ar: "تنسيق رقم الهاتف غير صالح",
            },
            invalidType: {
                en: "Invalid request type",
                ar: "نوع الطلب غير صالح",
            },
            statusRequired: {
                en: "Status is required",
                ar: "الحالة مطلوبة",
            },
            invalidStatus: {
                en: "Invalid status",
                ar: "حالة غير صالحة",
            },
        },
    },
    blog: {
        created: {
            en: "Blog created successfully",
            ar: "تم إنشاء المدونة بنجاح",
        },
        updated: {
            en: "Blog updated successfully",
            ar: "تم تحديث المدونة بنجاح",
        },
        deleted: {
            en: "Blog deleted successfully",
            ar: "تم حذف المدونة بنجاح",
        },
        retrieved: {
            en: "Blog retrieved successfully",
            ar: "تم استرجاع المدونة بنجاح",
        },
        errors: {
            notFound: {
                en: "Blog not found",
                ar: "لم يتم العثور على المدونة",
            },
            createFailed: {
                en: "Failed to create blog",
                ar: "فشل في إنشاء المدونة",
            },
            updateFailed: {
                en: "Failed to update blog",
                ar: "فشل في تحديث المدونة",
            },
            deleteFailed: {
                en: "Failed to delete blog",
                ar: "فشل في حذف المدونة",
            },
            retrieveFailed: {
                en: "Failed to retrieve blog",
                ar: "فشل في استرجاع المدونة",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            titleRequired: {
                en: "Title is required",
                ar: "العنوان مطلوب",
            },
            titleMaxLength: {
                en: "Title cannot exceed 200 characters",
                ar: "لا يمكن أن يتجاوز العنوان 200 حرف",
            },
            descriptionRequired: {
                en: "Description is required",
                ar: "الوصف مطلوب",
            },
            descriptionMaxLength: {
                en: "Description cannot exceed 2000 characters",
                ar: "لا يمكن أن يتجاوز الوصف 2000 حرف",
            },
            imageRequired: {
                en: "Image is required",
                ar: "الصورة مطلوبة",
            },
            invalidDate: {
                en: "Invalid date format",
                ar: "تنسيق التاريخ غير صالح",
            },
            statusRequired: {
                en: "Status is required",
                ar: "الحالة مطلوبة",
            },
            invalidStatus: {
                en: "Invalid status value",
                ar: "قيمة الحالة غير صالحة",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationTitleRequired: {
                en: "Title is required for translations",
                ar: "العنوان مطلوب للترجمات",
            },
            translationDescriptionRequired: {
                en: "Description is required for translations",
                ar: "الوصف مطلوب للترجمات",
            },
        },
    },
    files: {
        uploaded: {
            en: "File(s) uploaded successfully",
            ar: "تم رفع الملف (الملفات) بنجاح",
        },
        videoUploaded: {
            en: "Video uploaded successfully",
            ar: "تم رفع الفيديو بنجاح",
        },
        deleted: {
            en: "File deleted successfully",
            ar: "تم حذف الملف بنجاح",
        },
        errors: {
            noFile: {
                en: "No file uploaded",
                ar: "لم يتم رفع أي ملف",
            },
            uploadFailed: {
                en: "Failed to upload file(s)",
                ar: "فشل في رفع الملف (الملفات)",
            },
            videoSizeTooLarge: {
                en: "Video size is too large",
                ar: "حجم الفيديو كبير جدًا",
            },
            fileSizeTooLarge: {
                en: "File size is too large",
                ar: "حجم الملف كبير جدًا",
            },
            invalidFileType: {
                en: "Invalid file type",
                ar: "نوع الملف غير صالح",
            },
            videoUploadFailed: {
                en: "Failed to upload video",
                ar: "فشل في رفع الفيديو",
            },
            deleteFailed: {
                en: "Failed to delete file",
                ar: "فشل في حذف الملف",
            },
        },
    },
    position: {
        created: {
            en: "Position created successfully",
            ar: "تم إنشاء المنصب بنجاح",
        },
        updated: {
            en: "Position updated successfully",
            ar: "تم تحديث المنصب بنجاح",
        },
        deleted: {
            en: "Position deleted successfully",
            ar: "تم حذف المنصب بنجاح",
        },
        retrieved: {
            en: "Position retrieved successfully",
            ar: "تم استرجاع المنصب بنجاح",
        },
        errors: {
            notFound: {
                en: "Position not found",
                ar: "لم يتم العثور على المنصب",
            },
            createFailed: {
                en: "Failed to create position",
                ar: "فشل في إنشاء المنصب",
            },
            updateFailed: {
                en: "Failed to update position",
                ar: "فشل في تحديث المنصب",
            },
            deleteFailed: {
                en: "Failed to delete position",
                ar: "فشل في حذف المنصب",
            },
            retrieveFailed: {
                en: "Failed to retrieve position",
                ar: "فشل في استرجاع المنصب",
            },
        },
        validation: {
            nameRequired: {
                en: "Position name is required",
                ar: "اسم المنصب مطلوب",
            },
        },
    },
    jobApplication: {
        created: {
            en: "Job application created successfully",
            ar: "تم إنشاء طلب التوظيف بنجاح",
        },
        updated: {
            en: "Job application updated successfully",
            ar: "تم تحديث طلب التوظيف بنجاح",
        },
        deleted: {
            en: "Job application deleted successfully",
            ar: "تم حذف طلب التوظيف بنجاح",
        },
        retrieved: {
            en: "Job application retrieved successfully",
            ar: "تم استرجاع طلب التوظيف بنجاح",
        },
        errors: {
            notFound: {
                en: "Job application not found",
                ar: "لم يتم العثور على طلب التوظيف",
            },
            positionNotFound: {
                en: "Position not found",
                ar: "لم يتم العثور على المنصب",
            },
            createFailed: {
                en: "Failed to create job application",
                ar: "فشل في إنشاء طلب التوظيف",
            },
            updateFailed: {
                en: "Failed to update job application",
                ar: "فشل في تحديث طلب التوظيف",
            },
            deleteFailed: {
                en: "Failed to delete job application",
                ar: "فشل في حذف طلب التوظيف",
            },
            retrieveFailed: {
                en: "Failed to retrieve job application",
                ar: "فشل في استرجاع طلب التوظيف",
            },
        },
        validation: {
            firstNameRequired: {
                en: "First name is required",
                ar: "الاسم الأول مطلوب",
            },
            lastNameRequired: {
                en: "Last name is required",
                ar: "اسم العائلة مطلوب",
            },
            jobTitleRequired: {
                en: "Job title is required",
                ar: "المسمى الوظيفي مطلوب",
            },
            positionRequired: {
                en: "Position is required",
                ar: "المنصب مطلوب",
            },
            phoneRequired: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            emailRequired: {
                en: "Email is required",
                ar: "البريد الإلكتروني مطلوب",
            },
            invalidEmail: {
                en: "Invalid email format",
                ar: "صيغة البريد الإلكتروني غير صحيحة",
            },
            cvRequired: {
                en: "CV is required",
                ar: "السيرة الذاتية مطلوبة",
            },
        },
    },
    hall: {
        created: {
            en: "Hall created successfully",
            ar: "تم إنشاء القاعة بنجاح",
        },
        updated: {
            en: "Hall updated successfully",
            ar: "تم تحديث القاعة بنجاح",
        },
        deleted: {
            en: "Hall deleted successfully",
            ar: "تم حذف القاعة بنجاح",
        },
        retrieved: {
            en: "Hall retrieved successfully",
            ar: "تم استرجاع القاعة بنجاح",
        },
        errors: {
            notFound: {
                en: "Hall not found",
                ar: "لم يتم العثور على القاعة",
            },
            branchNotFound: {
                en: "Branch not found",
                ar: "لم يتم العثور على الفرع",
            },
            coachNotFound: {
                en: "Coach not found",
                ar: "لم يتم العثور على المدرب",
            },
            createFailed: {
                en: "Failed to create hall",
                ar: "فشل في إنشاء القاعة",
            },
            updateFailed: {
                en: "Failed to update hall",
                ar: "فشل في تحديث القاعة",
            },
            deleteFailed: {
                en: "Failed to delete hall",
                ar: "فشل في حذف القاعة",
            },
            retrieveFailed: {
                en: "Failed to retrieve hall",
                ar: "فشل في استرجاع القاعة",
            },
            duplicateDays: {
                en: "Duplicate days are not allowed",
                ar: "لا يُسمح بتكرار الأيام",
            },
            invalidDayRange: {
                en: "Days must be between 1 and 7",
                ar: "يجب أن تكون الأيام بين 1 و 7",
            },
            invalidTimeRange: {
                en: "Main time range is invalid",
                ar: "نطاق الوقت الرئيسي غير صالح",
            },
            invalidClassTimeRange: (classNum) => ({
                en: `Time range for class ${classNum} is invalid`,
                ar: `نطاق الوقت للفصل ${classNum} غير صالح`,
            }),
            classTimeOutOfRange: (classNum) => ({
                en: `Class ${classNum} time is outside the main time range`,
                ar: `وقت الفصل ${classNum} خارج نطاق الوقت الرئيسي`,
            }),
            invalidProgramType: {
                en: "Invalid program type",
                ar: "نوع البرنامج غير صالح",
            },
            breakDurationRequired: {
                en: "Break duration is required when hall has break",
                ar: "مدة الاستراحة مطلوبة عندما يكون للقاعة استراحة",
            },
            breakAfterClassRequired: {
                en: "Break after class is required when hall has break",
                ar: "الاستراحة بعد الفصل مطلوبة عندما يكون للقاعة استراحة",
            },
            invalidBreakAfterClass: {
                en: "Break after class must be a valid class number",
                ar: "يجب أن تكون الاستراحة بعد الفصل رقم فصل صالح",
            },
        },
        validation: {
            nameRequired: {
                en: "Hall name is required",
                ar: "اسم القاعة مطلوب",
            },
            hallNoRequired: {
                en: "Hall number is required",
                ar: "رقم القاعة مطلوب",
            },
            programTypeRequired: {
                en: "Program type is required",
                ar: "نوع البرنامج مطلوب",
            },
            branchRequired: {
                en: "Branch is required",
                ar: "الفرع مطلوب",
            },
            genderRequired: {
                en: "Gender is required",
                ar: "الجنس مطلوب",
            },
            timeFromRequired: {
                en: "Start time is required",
                ar: "وقت البدء مطلوب",
            },
            timeToRequired: {
                en: "End time is required",
                ar: "وقت الانتهاء مطلوب",
            },
            invalidTimeFormat: {
                en: "Invalid time format. Use HH:mm (24-hour format)",
                ar: "تنسيق الوقت غير صالح. استخدم HH:mm (تنسيق 24 ساعة)",
            },
            numberOfClassesRequired: {
                en: "Number of classes is required",
                ar: "عدد الفصول مطلوب",
            },
            daysRequired: {
                en: "Days is required",
                ar: "الأيام مطلوبة",
            },
            invalidDays: {
                en: "Days must be between 1 and 7",
                ar: "يجب أن تكون الأيام بين 1 و 7",
            },
            classificationRequired: {
                en: "Hall classification is required",
                ar: "تصنيف القاعة مطلوب",
            },
            capacityRequired: {
                en: "Capacity is required when enable capacity is true",
                ar: "السعة مطلوبة عندما يكون تمكين السعة صحيحًا",
            },
            classNumberRequired: {
                en: "Class number is required",
                ar: "رقم الفصل مطلوب",
            },
            intervalRequired: {
                en: "Interval between classes is required",
                ar: "الفاصل الزمني بين الفصول مطلوب",
            },
            duplicateDays: {
                en: "Duplicate days are not allowed",
                ar: "لا يُسمح بتكرار الأيام",
            },
            invalidIntervalFormat: {
                en: "Interval must be a number in minutes",
                ar: "يجب أن تكون الفترة الزمنية رقمًا بالدقائق",
            },
            invalidIntervalRange: {
                en: "Interval must be between 1 and 180 minutes",
                ar: "يجب أن تكون الفترة الزمنية بين 1 و 180 دقيقة",
            },
            gradesInvalid: {
                en: "Invalid grades",
                ar: "درجات غير صالحة",
            },
            hasBreakRequired: {
                en: "Hall break setting is required",
                ar: "إعداد استراحة القاعة مطلوب",
            },
            breakDurationRequired: {
                en: "Break duration is required when hall has break",
                ar: "مدة الاستراحة مطلوبة عندما يكون للقاعة استراحة",
            },
            breakAfterClassRequired: {
                en: "Break after class is required when hall has break",
                ar: "الاستراحة بعد الفصل مطلوبة عندما يكون للقاعة استراحة",
            },
            invalidBreakAfterClass: {
                en: "Break after class must be a valid class number",
                ar: "يجب أن تكون الاستراحة بعد الفصل رقم فصل صالح",
            },
        },
    },
    subjects: {
        created: {
            en: "Subject created successfully",
            ar: "تم إنشاء المادة بنجاح",
        },
        updated: {
            en: "Subject updated successfully",
            ar: "تم تحديث المادة بنجاح",
        },
        deleted: {
            en: "Subject deleted successfully",
            ar: "تم حذف المادة بنجاح",
        },
        retrieved: {
            en: "Subjects retrieved successfully",
            ar: "تم استرجاع المواد بنجاح",
        },
        errors: {
            notFound: {
                en: "Subject not found",
                ar: "لم يتم العثور على المادة",
            },
            alreadyExists: {
                en: "Subject already exists",
                ar: "المادة موجودة بالفعل",
            },
            createFailed: {
                en: "Failed to create subject",
                ar: "فشل في إنشاء المادة",
            },
            updateFailed: {
                en: "Failed to update subject",
                ar: "فشل في تحديث المادة",
            },
            deleteFailed: {
                en: "Failed to delete subject",
                ar: "فشل في حذف المادة",
            },
            retrieveFailed: {
                en: "Failed to retrieve subjects",
                ar: "فشل في استرجاع المواد",
            },
            duplicateName: {
                en: "A subject with this name already exists",
                ar: "يوجد مادة بهذا الاسم بالفعل",
            },
            invalidGrades: {
                en: "Invalid grade values provided",
                ar: "قيم درجات غير صالحة",
            },
            invalidTranslation: {
                en: "Invalid translation data provided",
                ar: "تم تقديم بيانات ترجمة غير صالحة",
            },
        },
        validation: {
            nameRequired: {
                en: "Subject name is required",
                ar: "اسم المادة مطلوب",
            },
            name: {
                en: "Subject name is required",
                ar: "اسم المادة مطلوب",
            },
            educationType: {
                en: "Education type is required",
                ar: "نوع التعليم مطلوب",
            },
            educationTypeRequired: {
                en: "Education type is required",
                ar: "نوع التعليم مطلوب",
            },
            gradesRequired: {
                en: "At least one grade is required",
                ar: "مطلوب درجة واحدة على الأقل",
            },
            gradeMin: {
                en: "Grade must be between 1 and 12",
                ar: "يجب أن تكون الدرجة بين 1 و 12",
            },
            gradeMax: {
                en: "Grade must be between 1 and 12",
                ar: "يجب أن تكون الدرجة بين 1 و 12",
            },
            invalidGrades: {
                en: "Invalid grade values. Grades must be between 1 and 12",
                ar: "قيم درجات غير صالحة. يجب أن تكون الدرجات بين 1 و 12",
            },
            duplicateGrades: {
                en: "Duplicate grades are not allowed",
                ar: "لا يسمح بتكرار الدرجات",
            },
            invalidImage: {
                en: "Invalid image URL",
                ar: "رابط الصورة غير صالح",
            },
            invalidTranslations: {
                en: "Invalid translations data",
                ar: "بيانات الترجمة غير صالحة",
            },
        },
    },
    entertainmentSubjects: {
        created: {
            en: "Entertainment subject created successfully",
            ar: "تم إنشاء مادة الترفيه بنجاح",
        },
        updated: {
            en: "Entertainment subject updated successfully",
            ar: "تم تحديث مادة الترفيه بنجاح",
        },
        deleted: {
            en: "Entertainment subject deleted successfully",
            ar: "تم حذف مادة الترفيه بنجاح",
        },
        retrieved: {
            en: "Entertainment subjects retrieved successfully",
            ar: "تم استرجاع مواد الترفيه بنجاح",
        },
        errors: {
            notFound: {
                en: "Entertainment subject not found",
                ar: "لم يتم العثور على مادة الترفيه",
            },
            alreadyExists: {
                en: "Entertainment subject with this age group already exists for this subject",
                ar: "مادة الترفيه بهذه الفئة العمرية موجودة بالفعل لهذه المادة",
            },
            createFailed: {
                en: "Failed to create entertainment subject",
                ar: "فشل في إنشاء مادة الترفيه",
            },
            updateFailed: {
                en: "Failed to update entertainment subject",
                ar: "فشل في تحديث مادة الترفيه",
            },
            deleteFailed: {
                en: "Failed to delete entertainment subject",
                ar: "فشل في حذف مادة الترفيه",
            },
            retrieveFailed: {
                en: "Failed to retrieve entertainment subjects",
                ar: "فشل في استرجاع مواد الترفيه",
            },
            subjectNotFound: {
                en: "Subject not found",
                ar: "لم يتم العثور على المادة",
            },
            duplicateAgeGroup: {
                en: "Subject already assigned to this age group",
                ar: "تم تعيين المادة بالفعل لهذه الفئة العمرية",
            },
        },
        validation: {
            nameRequired: {
                en: "Entertainment subject",
                ar: "مادة ترفيهية",
            },
            subjectIdRequired: {
                en: "Subject ID is required",
                ar: "معرف المادة مطلوب",
            },
            ageGroupsRequired: {
                en: "At least one age group is required",
                ar: "مطلوب فئة عمرية واحدة على الأقل",
            },
            invalidAgeGroups: {
                en: "Invalid age group value",
                ar: "قيمة الفئة العمرية غير صالحة",
            },
            duplicateAgeGroups: {
                en: "Duplicate age groups are not allowed",
                ar: "لا يسمح بتكرار الفئات العمرية",
            },
            isActiveRequired: {
                en: "Active status is required",
                ar: "حالة النشاط مطلوبة",
            },
            ageGroupRequired: {
                en: "Age group is required",
                ar: "الفئة العمرية مطلوبة",
            },
            invalidAgeGroup: {
                en: "Invalid age group",
                ar: "فئة عمرية غير صالحة",
            },
            subjectIdsRequired: {
                en: "At least one subject is required",
                ar: "مطلوب مادة واحدة على الأقل",
            },
            invalidIsActive: {
                en: "Invalid active status",
                ar: "حالة نشاط غير صالحة",
            },
            invalidTranslations: {
                en: "Invalid translations data",
                ar: "بيانات الترجمة غير صالحة",
            },
            invalidGender: {
                en: "Invalid gender",
                ar: "ن،ع غير صالح",
            },
        },
    },
    programs: {
        created: {
            en: "Program created successfully",
            ar: "تم إنشاء البرنامج بنجاح",
        },
        updated: {
            en: "Program updated successfully",
            ar: "تم تحديث البرنامج بنجاح",
        },
        deleted: {
            en: "Program deleted successfully",
            ar: "تم حذف البرنامج بنجاح",
        },
        retrieved: {
            en: "Programs retrieved successfully",
            ar: "تم استرجاع البرامج بنجاح",
        },
        subjectsRetrieved: {
            en: "Program subjects retrieved successfully",
            ar: "تم استرداد مواد البرنامج بنجاح",
        },
        errors: {
            notFound: {
                en: "Program not found",
                ar: "البرنامج غير موجود",
            },
            alreadyExists: {
                en: "Program already exists",
                ar: "البرنامج موجود بالفعل",
            },
            createFailed: {
                en: "Failed to create program",
                ar: "فشل في إنشاء البرنامج",
            },
            updateFailed: {
                en: "Failed to update program",
                ar: "فشل في تحديث البرنامج",
            },
            deleteFailed: {
                en: "Failed to delete program",
                ar: "فشل في حذف البرنامج",
            },
            retrieveFailed: {
                en: "Failed to retrieve programs",
                ar: "فشل في استرجاع البرامج",
            },
            duplicateName: {
                en: "Program with this name already exists",
                ar: "يوجد برنامج بهذا الاسم بالفعل",
            },
            invalidType: {
                en: "Invalid program type",
                ar: "نوع البرنامج غير صالح",
            },
            invalidDates: {
                en: "Invalid program dates",
                ar: "تواريخ البرنامج غير صالحة",
            },
            branchNotFound: {
                en: "Branch not found",
                ar: "الفرع غير موجود",
            },
            hallNotFound: {
                en: "Hall not found",
                ar: "القاعة غير موجودة",
            },
            retrieveSubjectsFailed: {
                en: "Failed to retrieve program subjects",
                ar: "فشل في استرداد مواد البرنامج",
            },
        },
        validation: {
            nameRequired: {
                en: "Program name is required",
                ar: "اسم البرنامج مطلوب",
            },
            invalidType: {
                en: "Invalid program type",
                ar: "نوع البرنامج غير صالح",
            },
            educationTypeRequired: {
                en: "Education type is required",
                ar: "نوع التعليم مطلوب",
            },
            gradesRequired: {
                en: "At least one grade is required",
                ar: "مطلوب صف واحد على الأقل",
            },
            startDateRequired: {
                en: "Start date must be future date",
                ar: "تاريخ البدء يجب أن يكون في المستقبل",
            },
            endDateRequired: {
                en: "End date is required",
                ar: "تاريخ الانتهاء مطلوب",
            },
            invalidDateRange: {
                en: "End date must be after start date",
                ar: "تاريخ الانتهاء يجب أن يكون بعد تاريخ البدء",
            },
            subjectsRequired: {
                en: "At least one subject is required",
                ar: "مطلوب مادة واحدة على الأقل",
            },
            invalidPrice: {
                en: "Price must be greater than 0",
                ar: "السعر يجب أن يكون أكبر من 0",
            },
            branchRequired: {
                en: "Branch is required for center programs",
                ar: "الفرع مطلوب للبرامج في المركز",
            },
            hallRequired: {
                en: "Hall is required for center programs",
                ar: "القاعة مطلوبة للبرامج في المركز",
            },
            lessonsRequired: {
                en: "Number of lessons per week is required for center programs",
                ar: "عدد الدروس في الأسبوع مطلوب للبرامج في المركز",
            },
            name: {
                en: "Program name",
                ar: "اسم البرنامج",
            },
            grade: {
                en: "Grade",
                ar: "الصف",
            },
            gradeMin: {
                en: "Grade must be at least 1",
                ar: "يجب أن يكون الصف 1 على الأقل",
            },
            gradeMax: {
                en: "Grade cannot exceed 12",
                ar: "لا يمكن أن يتجاوز الصف 12",
            },
            invalidGrades: {
                en: "Invalid grade values",
                ar: "قيم الصفوف غير صالحة",
            },
            duplicateGrades: {
                en: "Duplicate grades are not allowed",
                ar: "لا يسمح بتكرار الصفوف",
            },
            type: {
                en: "Program type",
                ar: "نوع البرنامج",
            },
            educationType: {
                en: "Education type",
                ar: "نوع التعليم",
            },
            programType: {
                en: "Program classification",
                ar: "تصنيف البرنامج",
            },
            classification: {
                en: "Classification",
                ar: "التصنيف",
            },
            branch: {
                en: "Branch",
                ar: "الفرع",
            },
            hall: {
                en: "Hall",
                ar: "القاعة",
            },
            subjects: {
                en: "Subjects",
                ar: "المواد",
            },
            startDate: {
                en: "Start date",
                ar: "تاريخ البدء",
            },
            endDate: {
                en: "End date",
                ar: "تاريخ الانتهاء",
            },
            lessonsPerWeek: {
                en: "Lessons per week",
                ar: "عدد الدروس في الأسبوع",
            },
        },
    },
    entertainmentCategories: {
        created: {
            en: "Entertainment category created successfully",
            ar: "تم إنشاء فئة الترفيه بنجاح",
        },
        updated: {
            en: "Entertainment category updated successfully",
            ar: "تم تحديث فئة الترفيه بنجاح",
        },
        deleted: {
            en: "Entertainment category deleted successfully",
            ar: "تم حذف فئة الترفيه بنجاح",
        },
        retrieved: {
            en: "Entertainment categories retrieved successfully",
            ar: "تم استرجاع فئات الترفيه بنجاح",
        },
        errors: {
            notFound: {
                en: "Entertainment category not found",
                ar: "لم يتم العثور على فئة الترفيه",
            },
            alreadyExists: {
                en: "Entertainment category with this name already exists",
                ar: "فئة الترفيه بهذا الاسم موجودة بالفعل",
            },
            createFailed: {
                en: "Failed to create entertainment category",
                ar: "فشل في إنشاء فئة الترفيه",
            },
            updateFailed: {
                en: "Failed to update entertainment category",
                ar: "فشل في تحديث فئة الترفيه",
            },
            deleteFailed: {
                en: "Failed to delete entertainment category",
                ar: "فشل في حذف فئة الترفيه",
            },
            retrieveFailed: {
                en: "Failed to retrieve entertainment categories",
                ar: "فشل في استرجاع فئات الترفيه",
            },
            subjectNotFound: {
                en: "Subject not found",
                ar: "لم يتم العثور على المادة",
            },
            invalidSubjects: {
                en: "One or more subjects are invalid",
                ar: "واحد أو أكثر من المواد غير صالحة",
            },
        },
        validation: {
            nameRequired: {
                en: "Category name is required",
                ar: "اسم الفئة مطلوب",
            },
            nameMinLength: {
                en: "Category name must be at least 1 character",
                ar: "يجب أن يكون اسم الفئة حرفًا واحدًا على الأقل",
            },
            entertainmentSubjectIdsRequired: {
                en: "At least one subject is required",
                ar: "مطلوب مادة واحدة على الأقل",
            },
            invalidTranslations: {
                en: "Invalid translations data",
                ar: "بيانات الترجمة غير صالحة",
            },
            isActiveRequired: {
                en: "Active status is required",
                ar: "حالة النشاط مطلوبة",
            },
        },
    },
    entertainmentPrograms: {
        created: {
            en: "Entertainment program created successfully",
            ar: "تم إنشاء البرنامج الترفيهي بنجاح",
        },
        updated: {
            en: "Entertainment program updated successfully",
            ar: "تم تحديث البرنامج الترفيهي بنجاح",
        },
        deleted: {
            en: "Entertainment program deleted successfully",
            ar: "تم حذف البرنامج الترفيهي بنجاح",
        },
        retrieved: {
            en: "Entertainment programs retrieved successfully",
            ar: "تم استرجاع البرامج الترفيهية بنجاح",
        },
        errors: {
            notFound: {
                en: "Entertainment program not found",
                ar: "لم يتم العثور على البرنامج الترفيهي",
            },
            createFailed: {
                en: "Failed to create entertainment program",
                ar: "فشل في إنشاء البرنامج الترفيهي",
            },
            updateFailed: {
                en: "Failed to update entertainment program",
                ar: "فشل في تحديث البرنامج الترفيهي",
            },
            deleteFailed: {
                en: "Failed to delete entertainment program",
                ar: "فشل في حذف البرنامج الترفيهي",
            },
            retrieveFailed: {
                en: "Failed to retrieve entertainment programs",
                ar: "فشل في استرجاع البرامج الترفيهية",
            },
            invalidDateRange: {
                en: "End date must be after start date",
                ar: "يجب أن يكون تاريخ الانتهاء بعد تاريخ البدء",
            },
            hallNotAvailable: {
                en: "Hall is not available during the selected time period",
                ar: "القاعة غير متوفرة خلال الفترة الزمنية المحددة",
            },
            branchNotFound: {
                en: "Branch not found",
                ar: "لم يتم العثور على الفرع",
            },
            hallNotFound: {
                en: "Hall not found",
                ar: "لم يتم العثور على القاعة",
            },
            subjectNotFound: {
                en: "Subject not found",
                ar: "لم يتم العثور على المادة",
            },
            entertainmentSubjectNotFound: {
                en: "Entertainment subject not found",
                ar: "لم يتم العثور على موضوع الترفيه",
            },
            hallClassNotFound: {
                en: "Hall class not found",
                ar: "لم يتم العثور على الفصل في القاعة",
            },
            invalidGroupConfiguration: {
                en: "Invalid group configuration. Group names must be unique",
                ar: "تكوين المجموعة غير صالح. أسماء المجموعات يجب أن تكون فريدة",
            },
            duplicateSubjectAssignment: {
                en: "Duplicate subject assignment found for the same day",
                ar: "تم العثور على تعيين مزدوج للموضوع لنفس اليوم",
            },
        },
        validation: {
            nameRequired: {
                en: "Program name is required",
                ar: "اسم البرنامج مطلوب",
            },
            ageGroupRequired: {
                en: "Age group is required",
                ar: "الفئة العمرية مطلوبة",
            },
            branchIdRequired: {
                en: "Branch is required",
                ar: "الفرع مطلوب",
            },
            hallIdRequired: {
                en: "Hall is required",
                ar: "القاعة مطلوبة",
            },
            startDateRequired: {
                en: "Start date is required",
                ar: "تاريخ البدء مطلوب",
            },
            endDateRequired: {
                en: "End date is required",
                ar: "تاريخ الانتهاء مطلوب",
            },
            subjectAssignmentsRequired: {
                en: "At least one subject assignment is required",
                ar: "مطلوب تعيين مادة واحدة على الأقل",
            },
            programGroupsRequired: {
                en: "At least one program group is required",
                ar: "مطلوب مجموعة برنامج واحدة على الأقل",
            },
            invalidProgramGroups: {
                en: "Invalid program groups configuration",
                ar: "تكوين مجموعات البرنامج غير صالح",
            },
            invalidTranslations: {
                en: "Invalid translations data",
                ar: "بيانات الترجمة غير صالحة",
            },
            invalidSubjectAssignments: {
                en: "Invalid subject assignments data",
                ar: "بيانات تعيين المواد غير صالحة",
            },
            invalidDateRange: {
                en: "End date must be after start date",
                ar: "يجب أن يكون تاريخ الانتهاء بعد تاريخ البدء",
            },
            invalidPrices: {
                en: "Invalid prices. Prices must be positive numbers",
                ar: "أسعار غير صالحة. يجب أن تكون الأسعار أرقامًا موجبة",
            },
            groupNameRequired: {
                en: "Group name is required",
                ar: "اسم المجموعة مطلوب",
            },
            daysRequired: {
                en: "At least one day is required for each group",
                ar: "مطلوب يوم واحد على الأقل لكل مجموعة",
            },
            invalidDays: {
                en: "Invalid days specified for group",
                ar: "الأيام المحددة للمجموعة غير صالحة",
            },
            duplicateGroupNames: {
                en: "Duplicate group names are not allowed",
                ar: "أسماء المجموعات المكررة غير مسموح بها",
            },
            maxGroupsExceeded: {
                en: "Maximum of 2 groups are allowed",
                ar: "يُسمح بحد أقصى مجموعتين",
            },
            tooManyDays: {
                en: "Maximum of 3 days per group are allowed",
                ar: "يُسمح بحد أقصى 3 أيام لكل مجموعة",
            },
        },
    },
    groupSettings: {
        education: {
            created: {
                en: "Education group settings created successfully",
                ar: "تم إنشاء إعدادات المجموعة التعليمية بنجاح",
            },
            updated: {
                en: "Education group settings updated successfully",
                ar: "تم تحديث إعدادات المجموعة التعليمية بنجاح",
            },
            retrieved: {
                en: "Education group settings retrieved successfully",
                ar: "تم استرجاع إعدادات المجموعة التعليمية بنجاح",
            },
            deleted: {
                en: "Education group settings deleted successfully",
                ar: "تم حذف إعدادات المجموعة التعليمية بنجاح",
            },
            errors: {
                notFound: {
                    en: "Education group settings not found",
                    ar: "لم يتم العثور على إعدادات المجموعة التعليمية",
                },
                createFailed: {
                    en: "Failed to create education group settings",
                    ar: "فشل في إنشاء إعدادات المجموعة التعليمية",
                },
                updateFailed: {
                    en: "Failed to update education group settings",
                    ar: "فشل في تحديث إعدادات المجموعة التعليمية",
                },
                retrieveFailed: {
                    en: "Failed to retrieve education group settings",
                    ar: "فشل في استرجاع إعدادات المجموعة التعليمية",
                },
                deleteFailed: {
                    en: "Failed to delete education group settings",
                    ar: "فشل في حذف إعدادات المجموعة التعليمية",
                },
                invalidHallType: {
                    en: "Selected hall cannot be used for education groups",
                    ar: "لا يمكن استخدام القاعة المحددة للمجموعات التعليمية",
                },
            },
        },
        entertainment: {
            created: {
                en: "Entertainment group settings created successfully",
                ar: "تم إنشاء إعدادات المجموعة الترفيهية بنجاح",
            },
            updated: {
                en: "Entertainment group settings updated successfully",
                ar: "تم تحديث إعدادات المجموعة الترفيهية بنجاح",
            },
            retrieved: {
                en: "Entertainment group settings retrieved successfully",
                ar: "تم استرجاع إعدادات المجموعة الترفيهية بنجاح",
            },
            deleted: {
                en: "Entertainment group settings deleted successfully",
                ar: "تم حذف إعدادات المجموعة الترفيهية بنجاح",
            },
            errors: {
                notFound: {
                    en: "Entertainment group settings not found",
                    ar: "لم يتم العثور على إعدادات المجموعة الترفيهية",
                },
                createFailed: {
                    en: "Failed to create entertainment group settings",
                    ar: "فشل في إنشاء إعدادات المجموعة الترفيهية",
                },
                updateFailed: {
                    en: "Failed to update entertainment group settings",
                    ar: "فشل في تحديث إعدادات المجموعة الترفيهية",
                },
                retrieveFailed: {
                    en: "Failed to retrieve entertainment group settings",
                    ar: "فشل في استرجاع إعدادات المجموعة الترفيهية",
                },
                deleteFailed: {
                    en: "Failed to delete entertainment group settings",
                    ar: "فشل في حذف إعدادات المجموعة الترفيهية",
                },
                invalidHallType: {
                    en: "Selected hall cannot be used for entertainment groups",
                    ar: "لا يمكن استخدام القاعة المحددة للمجموعات الترفيهية",
                },
            },
        },
        halls: {
            retrieved: {
                en: "Halls retrieved successfully",
                ar: "تم استرجاع القاعات بنجاح",
            },
            errors: {
                notFound: {
                    en: "Hall not found",
                    ar: "لم يتم العثور على القاعة",
                },
                retrieveFailed: {
                    en: "Failed to retrieve halls",
                    ar: "فشل في استرجاع القاعات",
                },
            },
        },
        validation: {
            hallIdRequired: {
                en: "Hall ID is required",
                ar: "معرف القاعة مطلوب",
            },
            invalidHallId: {
                en: "Invalid hall ID format",
                ar: "تنسيق معرف القاعة غير صالح",
            },
            groupCapacityRequired: {
                en: "Group capacity is required",
                ar: "سعة المجموعة مطلوبة",
            },
            invalidGroupCapacity: {
                en: "Group capacity must be a positive number",
                ar: "يجب أن تكون سعة المجموعة رقمًا موجبًا",
            },
            firstSubGroupRequired: {
                en: "First sub-group value is required",
                ar: "قيمة المجموعة الفرعية الأولى مطلوبة",
            },
            invalidFirstSubGroup: {
                en: "First sub-group must be a positive number",
                ar: "يجب أن تكون المجموعة الفرعية الأولى رقمًا موجبًا",
            },
            secondSubGroupRequired: {
                en: "Second sub-group value is required",
                ar: "قيمة المجموعة الفرعية الثانية مطلوبة",
            },
            invalidSecondSubGroup: {
                en: "Second sub-group must be a positive number",
                ar: "يجب أن تكون المجموعة الفرعية الثانية رقمًا موجبًا",
            },
            supervisorSpanRequired: {
                en: "Supervisor span is required",
                ar: "نطاق المشرف مطلوب",
            },
            invalidSupervisorSpan: {
                en: "Supervisor span must be a positive number",
                ar: "يجب أن يكون نطاق المشرف رقمًا موجبًا",
            },
            invalidId: {
                en: "Invalid ID format",
                ar: "تنسيق المعرف غير صالح",
            },
            subGroupsExceedCapacity: {
                en: "Sum of sub-groups exceeds group capacity",
                ar: "مجموع المجموعات الفرعية يتجاوز سعة المجموعة",
            },
        },
        general: {
            hallAlreadyHasSettings: {
                en: "Hall already has group settings",
                ar: "القاعة لديها بالفعل إعدادات المجموعة",
            },
        },
    },
    supervisorType: {
        created: {
            en: "Supervisor type created successfully",
            ar: "تم إنشاء نوع المشرف بنجاح",
        },
        updated: {
            en: "Supervisor type updated successfully",
            ar: "تم تحديث نوع المشرف بنجاح",
        },
        retrieved: {
            en: "Supervisor type retrieved successfully",
            ar: "تم استرجاع نوع المشرف بنجاح",
        },
        deleted: {
            en: "Supervisor type deleted successfully",
            ar: "تم حذف نوع المشرف بنجاح",
        },
        errors: {
            notFound: {
                en: "Supervisor type not found",
                ar: "نوع المشرف غير موجود",
            },
            createFailed: {
                en: "Failed to create supervisor type",
                ar: "فشل في إنشاء نوع المشرف",
            },
            updateFailed: {
                en: "Failed to update supervisor type",
                ar: "فشل في تحديث نوع المشرف",
            },
            retrieveFailed: {
                en: "Failed to retrieve supervisor type",
                ar: "فشل في استرجاع نوع المشرف",
            },
            deleteFailed: {
                en: "Failed to delete supervisor type",
                ar: "فشل في حذف نوع المشرف",
            },
        },
        validation: {
            nameRequired: {
                en: "Name is required",
                ar: "الاسم مطلوب",
            },
            invalidName: {
                en: "Name must be a valid string",
                ar: "يجب أن يكون الاسم نصًا صالحًا",
            },
            translationsInvalid: {
                en: "Translations format is invalid",
                ar: "تنسيق الترجمات غير صالح",
            },
            invalidId: {
                en: "Invalid ID format",
                ar: "تنسيق المعرف غير صالح",
            },
            languageIdRequired: {
                en: "Language ID is required",
                ar: "معرف اللغة مطلوب",
            },
            invalidLanguageId: {
                en: "Invalid language ID format",
                ar: "تنسيق معرف اللغة غير صالح",
            },
            translationNameRequired: {
                en: "Translation name is required",
                ar: "اسم الترجمة مطلوب",
            },
        },
    },
    supervisor: {
        created: {
            en: "Supervisor created successfully",
            ar: "تم إنشاء المشرف بنجاح",
        },
        updated: {
            en: "Supervisor updated successfully",
            ar: "تم تحديث المشرف بنجاح",
        },
        retrieved: {
            en: "Supervisor retrieved successfully",
            ar: "تم استرجاع المشرف بنجاح",
        },
        deleted: {
            en: "Supervisor deleted successfully",
            ar: "تم حذف المشرف بنجاح",
        },
        errors: {
            notFound: {
                en: "Supervisor not found",
                ar: "المشرف غير موجود",
            },
            createFailed: {
                en: "Failed to create supervisor",
                ar: "فشل في إنشاء المشرف",
            },
            updateFailed: {
                en: "Failed to update supervisor",
                ar: "فشل في تحديث المشرف",
            },
            retrieveFailed: {
                en: "Failed to retrieve supervisor",
                ar: "فشل في استرجاع المشرف",
            },
            deleteFailed: {
                en: "Failed to delete supervisor",
                ar: "فشل في حذف المشرف",
            },
            employeeNotFound: {
                en: "Employee not found",
                ar: "الموظف غير موجود",
            },
            supervisorTypeNotFound: {
                en: "Supervisor type not found",
                ar: "نوع المشرف غير موجود",
            },
            alreadyExists: {
                en: "A supervisor with this employee and type already exists",
                ar: "يوجد بالفعل مشرف بهذا الموظف ونوع المشرف",
            },
        },
        validation: {
            employeeIdRequired: {
                en: "Employee ID is required",
                ar: "معرف الموظف مطلوب",
            },
            invalidEmployeeId: {
                en: "Invalid employee ID format",
                ar: "تنسيق معرف الموظف غير صالح",
            },
            supervisorTypeIdRequired: {
                en: "Supervisor type ID is required",
                ar: "معرف نوع المشرف مطلوب",
            },
            invalidSupervisorTypeId: {
                en: "Invalid supervisor type ID format",
                ar: "تنسيق معرف نوع المشرف غير صالح",
            },
            invalidNumberOfStudents: {
                en: "Number of students must be a non-negative integer",
                ar: "يجب أن يكون عدد الطلاب عددًا صحيحًا غير سالب",
            },
            invalidId: {
                en: "Invalid ID format",
                ar: "تنسيق المعرف غير صالح",
            },
        },
    },
    facilities: {
        created: {
            en: "Facility created successfully",
            ar: "تم إنشاء المرفق بنجاح",
        },
        updated: {
            en: "Facility updated successfully",
            ar: "تم تحديث المرفق بنجاح",
        },
        deleted: {
            en: "Facility deleted successfully",
            ar: "تم حذف المرفق بنجاح",
        },
        retrieved: {
            en: "Facility retrieved successfully",
            ar: "تم استرجاع المرفق بنجاح",
        },
        errors: {
            notFound: {
                en: "Facility not found",
                ar: "لم يتم العثور على المرفق",
            },
            createFailed: {
                en: "Failed to create facility",
                ar: "فشل في إنشاء المرفق",
            },
            updateFailed: {
                en: "Failed to update facility",
                ar: "فشل في تحديث المرفق",
            },
            deleteFailed: {
                en: "Failed to delete facility",
                ar: "فشل في حذف المرفق",
            },
            retrieveFailed: {
                en: "Failed to retrieve facility",
                ar: "فشل في استرجاع المرفق",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            typeRequired: {
                en: "Facility type is required",
                ar: "نوع المرفق مطلوب",
            },
            planRequired: {
                en: "Facility plan is required",
                ar: "خطة المرفق مطلوبة",
            },
            scheduledTimeRequired: {
                en: "Scheduled time is required",
                ar: "وقت الجدولة مطلوب",
            },
            branchesRequired: {
                en: "At least one branch must be assigned",
                ar: "يجب تعيين فرع واحد على الأقل",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationTypeRequired: {
                en: "Type is required for translations",
                ar: "النوع مطلوب للترجمات",
            },
        },
    },
    // ecommerce module
    categories: {
        created: {
            en: "Category created successfully",
            ar: "تم إنشاء الفئة بنجاح",
        },
        updated: {
            en: "Category updated successfully",
            ar: "تم تحديث الفئة بنجاح",
        },
        deleted: {
            en: "Category deleted successfully",
            ar: "تم حذف الفئة بنجاح",
        },
        retrieved: {
            en: "Category retrieved successfully",
            ar: "تم استرجاع الفئة بنجاح",
        },
        errors: {
            notFound: {
                en: "Category not found",
                ar: "لم يتم العثور على الفئة",
            },
            createFailed: {
                en: "Failed to create category",
                ar: "فشل في إنشاء الفئة",
            },
            updateFailed: {
                en: "Failed to update category",
                ar: "فشل في تحديث الفئة",
            },
            deleteFailed: {
                en: "Failed to delete category",
                ar: "فشل في حذف الفئة",
            },
            retrieveFailed: {
                en: "Failed to retrieve category",
                ar: "فشل في استرجاع الفئة",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            nameRequired: {
                en: "Name is required",
                ar: "الاسم مطلوب",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationNameRequired: {
                en: "Name is required for translations",
                ar: "الاسم مطلوب للترجمات",
            },
        },
    },
    variants: {
        created: {
            en: "Variant created successfully",
            ar: "تم إنشاء المتغير بنجاح",
        },
        updated: {
            en: "Variant updated successfully",
            ar: "تم تحديث المتغير بنجاح",
        },
        deleted: {
            en: "Variant deleted successfully",
            ar: "تم حذف المتغير بنجاح",
        },
        retrieved: {
            en: "Variant retrieved successfully",
            ar: "تم استرجاع المتغير بنجاح",
        },
        errors: {
            notFound: {
                en: "Variant not found",
                ar: "لم يتم العثور على المتغير",
            },
            createFailed: {
                en: "Failed to create variant",
                ar: "فشل في إنشاء المتغير",
            },
            updateFailed: {
                en: "Failed to update variant",
                ar: "فشل في تحديث المتغير",
            },
            deleteFailed: {
                en: "Failed to delete variant",
                ar: "فشل في حذف المتغير",
            },
            retrieveFailed: {
                en: "Failed to retrieve variant",
                ar: "فشل في استرجاع المتغير",
            },
            invalidAttributeType: {
                en: "Attribute type must be one of the variant types",
                ar: "يجب أن يكون نوع السمة أحد أنواع المتغيرات",
            },
            colorCodeRequired: {
                en: "Color code is required for color attributes",
                ar: "رمز اللون مطلوب لسمات اللون",
            },
        },
        validation: {
            categoryIdRequired: {
                en: "Category ID is required",
                ar: "معرف الفئة مطلوب",
            },
            variantTypesRequired: {
                en: "At least one variant type is required",
                ar: "مطلوب نوع متغير واحد على الأقل",
            },
            attributesRequired: {
                en: "At least one attribute is required",
                ar: "مطلوبة سمة واحدة على الأقل",
            },
            attributeTypeRequired: {
                en: "Attribute type is required",
                ar: "نوع السمة مطلوب",
            },
            attributeNameRequired: {
                en: "Attribute name is required",
                ar: "اسم السمة مطلوب",
            },
            attributeNameArRequired: {
                en: "Arabic attribute name is required",
                ar: "اسم السمة باللغة العربية مطلوب",
            },
            colorCodeRequired: {
                en: "Color code is required for color attributes",
                ar: "رمز اللون مطلوب لسمات اللون",
            },
        },
    },
    products: {
        created: {
            en: "Product created successfully",
            ar: "تم إنشاء المنتج بنجاح",
        },
        updated: {
            en: "Product updated successfully",
            ar: "تم تحديث المنتج بنجاح",
        },
        deleted: {
            en: "Product deleted successfully",
            ar: "تم حذف المنتج بنجاح",
        },
        retrieved: {
            en: "Products retrieved successfully",
            ar: "تم استرجاع المنتجات بنجاح",
        },
        errors: {
            notFound: {
                en: "Product not found",
                ar: "لم يتم العثور على المنتج",
            },
            createFailed: {
                en: "Failed to create product",
                ar: "فشل في إنشاء المنتج",
            },
            updateFailed: {
                en: "Failed to update product",
                ar: "فشل في تحديث المنتج",
            },
            deleteFailed: {
                en: "Failed to delete product",
                ar: "فشل في حذف المنتج",
            },
            retrieveFailed: {
                en: "Failed to retrieve products",
                ar: "فشل في استرجاع المنتجات",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            nameRequired: {
                en: "Product name is required",
                ar: "اسم المنتج مطلوب",
            },
            typeRequired: {
                en: "Product type is required",
                ar: "نوع المنتج مطلوب",
            },
            invalidType: {
                en: "Invalid product type. Must be one of: PHYSICAL, DIGITAL, SERVICE, or PACKAGE",
                ar: "نوع المنتج غير صالح. يجب أن يكون أحد الأنواع: منتج مادي، منتج رقمي، خدمة، أو حزمة",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationNameRequired: {
                en: "Name is required for translations",
                ar: "الاسم مطلوب للترجمات",
            },
        },
    },
    productGroups: {
        assigned: {
            en: "Product assigned to group successfully",
            ar: "تم تعيين المنتج إلى المجموعة بنجاح",
        },
        removed: {
            en: "Product removed from group successfully",
            ar: "تم إزالة المنتج من المجموعة بنجاح",
        },
        retrieved: {
            en: "Product group data retrieved successfully",
            ar: "تم استرجاع بيانات مجموعة المنتجات بنجاح",
        },
        errors: {
            notFound: {
                en: "Product group not found",
                ar: "لم يتم العثور على مجموعة المنتجات",
            },
            assignFailed: {
                en: "Failed to assign product to group",
                ar: "فشل في تعيين المنتج إلى المجموعة",
            },
            removeFailed: {
                en: "Failed to remove product from group",
                ar: "فشل في إزالة المنتج من المجموعة",
            },
            retrieveFailed: {
                en: "Failed to retrieve product group data",
                ar: "فشل في استرجاع بيانات مجموعة المنتجات",
            },
            alreadyAssigned: {
                en: "Product is already assigned to this group",
                ar: "المنتج معين بالفعل إلى هذه المجموعة",
            },
            invalidGroupProduct: {
                en: "Selected product is not a group product",
                ar: "المنتج المحدد ليس منتج مجموعة",
            },
        },
        validation: {
            groupProductIdRequired: {
                en: "Group product ID is required",
                ar: "معرف منتج المجموعة مطلوب",
            },
            assignedProductIdRequired: {
                en: "Assigned product ID is required",
                ar: "معرف المنتج المعين مطلوب",
            },
            assignmentIdRequired: {
                en: "Assignment ID is required",
                ar: "معرف التعيين مطلوب",
            },
        },
    },
    // TEACHER MESSAGES
    zones: {
        retrieved: {
            en: "Zones retrieved successfully",
            ar: "تم استرجاع المناطق بنجاح",
        },
        errors: {
            notFound: {
                en: "Zone not found",
                ar: "لم يتم العثور على المنطقة",
            },
            retrieveFailed: {
                en: "Failed to retrieve zones",
                ar: "فشل في استرجاع المناطق",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            nameRequired: {
                en: "Zone name is required",
                ar: "اسم المنطقة مطلوب",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationNameRequired: {
                en: "Name is required for translations",
                ar: "الاسم مطلوب للترجمات",
            },
        },
    },
    zoneGroups: {
        created: {
            en: "Zone group created successfully",
            ar: "تم إنشاء مجموعة المناطق بنجاح",
        },
        updated: {
            en: "Zone group updated successfully",
            ar: "تم تحديث مجموعة المناطق بنجاح",
        },
        deleted: {
            en: "Zone group deleted successfully",
            ar: "تم حذف مجموعة المناطق بنجاح",
        },
        retrieved: {
            en: "Zone groups retrieved successfully",
            ar: "تم استرجاع مجموعات المناطق بنجاح",
        },
        errors: {
            notFound: {
                en: "Zone group not found",
                ar: "لم يتم العثور على مجموعة المناطق",
            },
            createFailed: {
                en: "Failed to create zone group",
                ar: "فشل في إنشاء مجموعة المناطق",
            },
            updateFailed: {
                en: "Failed to update zone group",
                ar: "فشل في تحديث مجموعة المناطق",
            },
            deleteFailed: {
                en: "Failed to delete zone group",
                ar: "فشل في حذف مجموعة المناطق",
            },
            retrieveFailed: {
                en: "Failed to retrieve zone groups",
                ar: "فشل في استرجاع مجموعات المناطق",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            nameRequired: {
                en: "Zone group name is required",
                ar: "اسم مجموعة المناطق مطلوب",
            },
            languageIdRequired: {
                en: "Language ID is required for translations",
                ar: "معرف اللغة مطلوب للترجمات",
            },
            translationNameRequired: {
                en: "Name is required for translations",
                ar: "الاسم مطلوب للترجمات",
            },
        },
    },
    zoneToZoneGroups: {
        created: {
            en: "Zone to zone group mapping(s) created successfully",
            ar: "تم إنشاء ربط المنطقة بمجموعة المناطق بنجاح",
        },
        updated: {
            en: "Zone to zone group mapping updated successfully",
            ar: "تم تحديث ربط المنطقة بمجموعة المناطق بنجاح",
        },
        deleted: {
            en: "Zone to zone group mapping deleted successfully",
            ar: "تم حذف ربط المنطقة بمجموعة المناطق بنجاح",
        },
        retrieved: {
            en: "Zone to zone group mappings retrieved successfully",
            ar: "تم استرجاع ربط المناطق بمجموعات المناطق بنجاح",
        },
        errors: {
            notFound: {
                en: "Zone to zone group mapping not found",
                ar: "لم يتم العثور على ربط المنطقة بمجموعة المناطق",
            },
            createFailed: {
                en: "Failed to create zone to zone group mapping(s)",
                ar: "فشل في إنشاء ربط المنطقة بمجموعة المناطق",
            },
            updateFailed: {
                en: "Failed to update zone to zone group mapping",
                ar: "فشل في تحديث ربط المنطقة بمجموعة المناطق",
            },
            deleteFailed: {
                en: "Failed to delete zone to zone group mapping",
                ar: "فشل في حذف ربط المنطقة بمجموعة المناطق",
            },
            retrieveFailed: {
                en: "Failed to retrieve zone to zone group mappings",
                ar: "فشل في استرجاع ربط المناطق بمجموعات المناطق",
            },
        },
        validation: {
            zoneGroupIdRequired: {
                en: "Zone group ID is required",
                ar: "معرف مجموعة المناطق مطلوب",
            },
            zoneIdsRequired: {
                en: "At least one zone ID is required",
                ar: "مطلوب معرف منطقة واحد على الأقل",
            },
            zoneIdsArray: {
                en: "Zone IDs must be an array",
                ar: "يجب أن تكون معرفات المناطق عبارة عن مصفوفة",
            },
            mappingsArray: {
                en: "At least one mapping is required",
                ar: "مطلوب تعيين واحد على الأقل",
            },
        },
    },
    academicYearMessages: {
        created: {
            en: "Academic year created successfully",
            ar: "تم إنشاء العام الدراسي بنجاح",
        },
        updated: {
            en: "Academic year updated successfully",
            ar: "تم تحديث العام الدراسي بنجاح",
        },
        deleted: {
            en: "Academic year deleted successfully",
            ar: "تم حذف العام الدراسي بنجاح",
        },
        retrieved: {
            en: "Academic years retrieved successfully",
            ar: "تم استرجاع العام الدراسي بنجاح",
        },
        started: {
            en: "Academic year started successfully",
            ar: "تم بدء العام الدراسي بنجاح",
        },
        finished: {
            en: "Academic year finished successfully",
            ar: "تم إنهاء العام الدراسي بنجاح",
        },
        errors: {
            notFound: {
                en: "Academic year not found",
                ar: "لم يتم العثور على العام الدراسي",
            },
            createFailed: {
                en: "Failed to create academic year",
                ar: "فشل في إنشاء العام الدراسي",
            },
            updateFailed: {
                en: "Failed to update academic year",
                ar: "فشل في تحديث العام الدراسي",
            },
            deleteFailed: {
                en: "Failed to delete academic year",
                ar: "فشل في حذف العام الدراسي",
            },
            retrieveFailed: {
                en: "Failed to retrieve academic years",
                ar: "فشل في استرجاع العام الدراسي",
            },
            startFailed: {
                en: "Failed to start academic year",
                ar: "فشل في بدء العام الدراسي",
            },
            finishFailed: {
                en: "Failed to finish academic year",
                ar: "فشل في إنهاء العام الدراسي",
            },
            alreadyExists: {
                en: "Academic year with the same year and education type already exists",
                ar: "العام الدراسي بنفس السنة ونوع التعليم موجود بالفعل",
            },
            alreadyStarted: {
                en: "Academic year has already been started",
                ar: "تم بدء العام الدراسي بالفعل",
            },
            alreadyFinished: {
                en: "Academic year has already been finished",
                ar: "تم إنهاء العام الدراسي بالفعل",
            },
            notStartedYet: {
                en: "Academic year has not been started yet",
                ar: "لم يتم بدء العام الدراسي بعد",
            },
            cannotDeleteActive: {
                en: "Cannot delete an academic year that has been started or finished",
                ar: "لا يمكن حذف عام دراسي تم بدؤه أو إنهاؤه",
            },
            englishInTranslations: {
                en: "English content should be in main fields, not in translations",
                ar: "يجب أن يكون المحتوى الإنجليزي في الحقول الرئيسية، وليس في الترجمات",
            },
        },
        validation: {
            yearRequired: {
                en: "Academic year is required",
                ar: "السنة الدراسية مطلوبة",
            },
            invalidYear: {
                en: "Academic year must be a valid 4-digit year",
                ar: "يجب أن تكون السنة الدراسية عام صالح من 4 أرقام",
            },
            numberOfSemestersRequired: {
                en: "Number of semesters is required",
                ar: "عدد الفصول الدراسية مطلوب",
            },
            invalidNumberOfSemesters: {
                en: "Number of semesters must be a positive integer between 1 and 4",
                ar: "يجب أن يكون عدد الفصول الدراسية عددًا صحيحًا موجبًا بين 1 و 4",
            },
            educationTypeRequired: {
                en: "Education type is required",
                ar: "نوع التعليم مطلوب",
            },
            invalidEducationType: {
                en: "Invalid education type. Must be KWT, BRITISH, or AMERICAN",
                ar: "نوع التعليم غير صالح. يجب أن يكون KWT أو BRITISH أو AMERICAN",
            },
            semestersRequired: {
                en: "Semesters are required",
                ar: "الفصول الدراسية مطلوبة",
            },
            semesterNumberRequired: {
                en: "Semester number is required",
                ar: "رقم الفصل الدراسي مطلوب",
            },
            nameEnRequired: {
                en: "Semester name (English) is required",
                ar: "اسم الفصل الدراسي (الإنجليزية) مطلوب",
            },
            nameArRequired: {
                en: "Semester name (Arabic) is required",
                ar: "اسم الفصل الدراسي (العربية) مطلوب",
            },
            startDateRequired: {
                en: "Start date is required",
                ar: "تاريخ البدء مطلوب",
            },
            endDateRequired: {
                en: "End date is required",
                ar: "تاريخ الانتهاء مطلوب",
            },
            endDateAfterStartDate: {
                en: "End date must be after start date",
                ar: "يجب أن يكون تاريخ الانتهاء بعد تاريخ البدء",
            },
            examNightsStartDateRequired: {
                en: "Exam nights start date is required",
                ar: "تاريخ بدء ليالي الامتحان مطلوب",
            },
            examNightsEndDateRequired: {
                en: "Exam nights end date is required",
                ar: "تاريخ انتهاء ليالي الامتحان مطلوب",
            },
            examNightsEndDateAfterStartDate: {
                en: "Exam nights end date must be after start date",
                ar: "يجب أن يكون تاريخ انتهاء ليالي الامتحان بعد تاريخ البدء",
            },
            finalRevisionStartDateRequired: {
                en: "Final revision start date is required",
                ar: "تاريخ بدء المراجعة النهائية مطلوب",
            },
            finalRevisionEndDateRequired: {
                en: "Final revision end date is required",
                ar: "تاريخ انتهاء المراجعة النهائية مطلوب",
            },
            finalRevisionEndDateAfterStartDate: {
                en: "Final revision end date must be after start date",
                ar: "يجب أن يكون تاريخ انتهاء المراجعة النهائية بعد تاريخ البدء",
            },
            semesterCountMismatch: {
                en: "Number of semesters must match the provided semesters array length",
                ar: "يجب أن يتطابق عدد الفصول الدراسية مع طول مصفوفة الفصول الدراسية المقدمة",
            },
        },
    },
    teacherMessages: {
        created: {
            en: "Teacher created successfully",
            ar: "تم إنشاء المعلم بنجاح",
        },
        updated: {
            en: "Teacher updated successfully",
            ar: "تم تحديث المعلم بنجاح",
        },
        deleted: {
            en: "Teacher deleted successfully",
            ar: "تم حذف المعلم بنجاح",
        },
        retrieved: {
            en: "Teacher retrieved successfully",
            ar: "تم استرجاع المعلم بنجاح",
        },
        errors: {
            notFound: {
                en: "Teacher not found",
                ar: "لم يتم العثور على المعلم",
            },
            createFailed: {
                en: "Failed to create teacher",
                ar: "فشل في إنشاء المعلم",
            },
            updateFailed: {
                en: "Failed to update teacher",
                ar: "فشل في تحديث المعلم",
            },
            deleteFailed: {
                en: "Failed to delete teacher",
                ar: "فشل في حذف المعلم",
            },
            retrieveFailed: {
                en: "Failed to retrieve teacher",
                ar: "فشل في استرجاع المعلم",
            },
            civilIdAlreadyExists: {
                en: "A teacher with this Civil ID already exists",
                ar: "يوجد بالفعل معلم بهذا الرقم المدني",
            },
            tooManyCertifications: {
                en: "Maximum of 3 teaching certifications allowed",
                ar: "الحد الأقصى المسموح به هو 3 شهادات تدريس",
            },
        },
        validation: {
            nameRequired: {
                en: "Teacher name is required",
                ar: "اسم المعلم مطلوب",
            },
            nameArRequired: {
                en: "Teacher Arabic name is required",
                ar: "اسم المعلم بالعربية مطلوب",
            },
            civilIdRequired: {
                en: "Civil ID is required",
                ar: "الرقم المدني مطلوب",
            },
            civilIdInvalid: {
                en: "Civil ID must be between 8 and 12 characters",
                ar: "يجب أن يكون الرقم المدني بين 8 و 12 حرفًا",
            },
            nationalityRequired: {
                en: "Nationality is required",
                ar: "الجنسية مطلوبة",
            },
            genderRequired: {
                en: "Gender is required",
                ar: "الجنس مطلوب",
            },
            genderInvalid: {
                en: "Invalid gender. Must be MALE or FEMALE",
                ar: "جنس غير صالح. يجب أن يكون ذكر أو أنثى",
            },
            phoneNumberRequired: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            phoneNumberInvalid: {
                en: "Phone number must be at least 8 characters",
                ar: "يجب أن يكون رقم الهاتف 8 أرقام على الأقل",
            },
            academicDegreeRequired: {
                en: "Academic degree is required",
                ar: "الدرجة الأكاديمية مطلوبة",
            },
            academicDegreeInvalid: {
                en: "Invalid academic degree",
                ar: "درجة أكاديمية غير صالحة",
            },
            educationTypeRequired: {
                en: "Education type is required",
                ar: "نوع التعليم مطلوب",
            },
            educationTypeInvalid: {
                en: "Invalid education type. Must be KWT, BRITISH, or AMERICAN",
                ar: "نوع تعليم غير صالح. يجب أن يكون كويتي، بريطاني، أو أمريكي",
            },
            specializationRequired: {
                en: "Specialization is required",
                ar: "التخصص مطلوب",
            },
            universityRequired: {
                en: "University is required",
                ar: "الجامعة مطلوبة",
            },
            yearsOfExperienceRequired: {
                en: "Years of experience is required",
                ar: "سنوات الخبرة مطلوبة",
            },
            yearsOfExperienceInvalid: {
                en: "Years of experience must be a positive number",
                ar: "يجب أن تكون سنوات الخبرة رقمًا موجبًا",
            },
            academicYearIdRequired: {
                en: "Academic year is required",
                ar: "السنة الأكاديمية مطلوبة",
            },
            gradesRequired: {
                en: "At least one grade must be selected",
                ar: "يجب اختيار صف دراسي واحد على الأقل",
            },
            gradesInvalid: {
                en: "Grades must be between 1 and 12",
                ar: "يجب أن تكون الصفوف الدراسية بين 1 و 12",
            },
            zoneIdsRequired: {
                en: "At least one zone must be selected",
                ar: "يجب اختيار منطقة واحدة على الأقل",
            },
            subjectGradesRequired: {
                en: "At least one subject and grade must be added",
                ar: "يجب إضافة مادة وصف واحد على الأقل",
            },
            subjectIdRequired: {
                en: "Subject ID is required",
                ar: "معرف المادة مطلوب",
            },
            gradeRequired: {
                en: "Grade is required",
                ar: "الصف الدراسي مطلوب",
            },
            gradeInvalid: {
                en: "Grade must be between 1 and 12",
                ar: "يجب أن يكون الصف الدراسي بين 1 و 12",
            },
            priceRequired: {
                en: "Price is required",
                ar: "السعر مطلوب",
            },
            priceInvalid: {
                en: "Price must be a positive number",
                ar: "يجب أن يكون السعر رقمًا موجبًا",
            },
            availabilityRequired: {
                en: "At least one availability slot must be added",
                ar: "يجب إضافة فترة توفر واحدة على الأقل",
            },
            semesterIdRequired: {
                en: "Semester ID is required",
                ar: "معرف الفصل الدراسي مطلوب",
            },
            dayRequired: {
                en: "Day is required",
                ar: "اليوم مطلوب",
            },
            dayInvalid: {
                en: "Invalid day",
                ar: "يوم غير صالح",
            },
            startTimeRequired: {
                en: "Start time is required",
                ar: "وقت البدء مطلوب",
            },
            startTimeInvalid: {
                en: "Invalid start time format. Use HH:MM (24-hour format)",
                ar: "تنسيق وقت البدء غير صالح. استخدم HH:MM (تنسيق 24 ساعة)",
            },
            endTimeRequired: {
                en: "End time is required",
                ar: "وقت الانتهاء مطلوب",
            },
            endTimeInvalid: {
                en: "Invalid end time format. Use HH:MM (24-hour format)",
                ar: "تنسيق وقت الانتهاء غير صالح. استخدم HH:MM (تنسيق 24 ساعة)",
            },
            endTimeAfterStartTime: {
                en: "End time must be after start time",
                ar: "يجب أن يكون وقت الانتهاء بعد وقت البدء",
            },
            teachingCertificationsLimit: {
                en: "Maximum 3 teaching certifications allowed",
                ar: "الحد الأقصى المسموح به هو 3 شهادات تدريس",
            },
            fileRequired: {
                en: "File is required",
                ar: "الملف مطلوب",
            },
        },
    },
    booking: {
        created: {
            en: "Booking created successfully",
            ar: "تم إنشاء الحجز بنجاح",
        },
        updated: {
            en: "Booking updated successfully",
            ar: "تم تحديث الحجز بنجاح",
        },
        deleted: {
            en: "Booking deleted successfully",
            ar: "تم حذف الحجز بنجاح",
        },
        retrieved: {
            en: "Booking retrieved successfully",
            ar: "تم استرجاع الحجز بنجاح",
        },
        friendInvited: {
            en: "Friend invited to booking successfully",
            ar: "تمت دعوة الصديق للحجز بنجاح",
        },
        errors: {
            notFound: {
                en: "Booking not found",
                ar: "الحجز غير موجود",
            },
            createFailed: {
                en: "Failed to create booking",
                ar: "فشل في إنشاء الحجز",
            },
            updateFailed: {
                en: "Failed to update booking",
                ar: "فشل في تحديث الحجز",
            },
            deleteFailed: {
                en: "Failed to delete booking",
                ar: "فشل في حذف الحجز",
            },
            retrieveFailed: {
                en: "Failed to retrieve booking",
                ar: "فشل في استرجاع الحجز",
            },
            programNotFound: {
                en: "Program not found",
                ar: "البرنامج غير موجود",
            },
            subjectNotFound: {
                en: "Subject not found",
                ar: "المادة غير موجودة",
            },
            studentNotFound: {
                en: "Student not found",
                ar: "الطالب غير موجود",
            },
            studentNotOwned: {
                en: "You do not have permission to book for this student",
                ar: "ليس لديك إذن للحجز لهذا الطالب",
            },
            invalidProgramType: {
                en: "Program type is not valid for this booking type",
                ar: "نوع البرنامج غير صالح لنوع الحجز هذا",
            },
            invalidBookingType: {
                en: "Invalid booking type",
                ar: "نوع الحجز غير صالح",
            },
            invalidSubjectPricing: {
                en: "Invalid subject pricing",
                ar: "تسعيرة المادة غير صالحة",
            },
            invalidTotalAmount: {
                en: "Invalid total amount",
                ar: "المبلغ الإجمالي غير صالح",
            },
            alreadyInvitedFriend: {
                en: "You have already invited a friend to this booking",
                ar: "لقد قمت بالفعل بدعوة صديق إلى هذا الحجز",
            },
            inviteFriendFailed: {
                en: "Failed to invite friend",
                ar: "فشل في دعوة الصديق",
            },
        },
        validation: {
            bookingTypeRequired: {
                en: "Booking type is required",
                ar: "نوع الحجز مطلوب",
            },
            educationTypeRequired: {
                en: "Education type is required",
                ar: "نوع التعليم مطلوب",
            },
            programClassificationRequired: {
                en: "Program classification is required",
                ar: "تصنيف البرنامج مطلوب",
            },
            programIdRequired: {
                en: "Program ID is required",
                ar: "معرف البرنامج مطلوب",
            },
            studentIdsRequired: {
                en: "At least one student is required",
                ar: "مطلوب طالب واحد على الأقل",
            },
            subjectsRequired: {
                en: "At least one subject is required",
                ar: "مطلوب مادة واحدة على الأقل",
            },
            invalidBookingType: {
                en: "Invalid booking type",
                ar: "نوع الحجز غير صالح",
            },
            invalidEducationType: {
                en: "Invalid education type",
                ar: "نوع التعليم غير صالح",
            },
            invalidProgramClassification: {
                en: "Invalid program classification",
                ar: "تصنيف البرنامج غير صالح",
            },
            gradeRequired: {
                en: "Grade is required",
                ar: "الصف الدراسي مطلوب",
            },
            totalAmountRequired: {
                en: "Total amount is required",
                ar: "المبلغ الإجمالي مطلوب",
            },
            invalidGrade: {
                en: "Invalid grade",
                ar: "الصف الدراسي غير صالح",
            },
            bookingIdRequired: {
                en: "Booking ID is required",
                ar: "معرف الحجز مطلوب",
            },
            friendCivilIdRequired: {
                en: "Friend Civil ID is required",
                ar: "الرقم المدني للصديق مطلوب",
            },
            friendCivilIdInvalid: {
                en: "Invalid Civil ID format for friend",
                ar: "صيغة الرقم المدني للصديق غير صالحة",
            },
            friendGradeRequired: {
                en: "Friend grade is required",
                ar: "الصف الدراسي للصديق مطلوب",
            },
            friendGradeInvalid: {
                en: "Friend grade must be between 1 and 12",
                ar: "يجب أن يكون الصف الدراسي للصديق بين 1 و 12",
            },
            friendPhoneRequired: {
                en: "Friend phone number is required",
                ar: "رقم هاتف الصديق مطلوب",
            },
            friendPhoneInvalid: {
                en: "Invalid phone number format for friend",
                ar: "صيغة رقم هاتف الصديق غير صالحة",
            },
            friendIdRequired: {
                en: "Friend ID is required",
                ar: "معرف الصديق مطلوب",
            },
            friendNameRequired: {
                en: "Friend name is required",
                ar: "اسم الصديق مطلوب",
            },
        },
    },
    student: {
        created: {
            en: "Student created successfully",
            ar: "تم إنشاء الطالب بنجاح",
        },
        updated: {
            en: "Student updated successfully",
            ar: "تم تحديث الطالب بنجاح",
        },
        deleted: {
            en: "Student deleted successfully",
            ar: "تم حذف الطالب بنجاح",
        },
        retrieved: {
            en: "Student retrieved successfully",
            ar: "تم استرجاع الطالب بنجاح",
        },
        errors: {
            notFound: {
                en: "Student not found",
                ar: "الطالب غير موجود",
            },
            createFailed: {
                en: "Failed to create student",
                ar: "فشل في إنشاء الطالب",
            },
            updateFailed: {
                en: "Failed to update student",
                ar: "فشل في تحديث الطالب",
            },
            deleteFailed: {
                en: "Failed to delete student",
                ar: "فشل في حذف الطالب",
            },
            retrieveFailed: {
                en: "Failed to retrieve student",
                ar: "فشل في استرجاع الطالب",
            },
            civilIdExists: {
                en: "A student with this Civil ID already exists",
                ar: "يوجد طالب بهذا الرقم المدني بالفعل",
            },
        },
        validation: {
            studentNameRequired: {
                en: "Student name is required",
                ar: "اسم الطالب مطلوب",
            },
            phoneNumberRequired: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            phoneNumberInvalid: {
                en: "Invalid phone number format",
                ar: "صيغة رقم الهاتف غير صالحة",
            },
            civilIdRequired: {
                en: "Civil ID is required",
                ar: "الرقم المدني مطلوب",
            },
            civilIdInvalid: {
                en: "Invalid Civil ID format",
                ar: "صيغة الرقم المدني غير صالحة",
            },
            relationshipRequired: {
                en: "Relationship is required",
                ar: "العلاقة مطلوبة",
            },
            gradeRequired: {
                en: "Grade is required",
                ar: "الصف الدراسي مطلوب",
            },
            gradeInvalid: {
                en: "Grade must be between 1 and 12",
                ar: "يجب أن يكون الصف الدراسي بين 1 و 12",
            },
            birthdateRequired: {
                en: "Birthdate is required",
                ar: "تاريخ الميلاد مطلوب",
            },
            genderRequired: {
                en: "Gender is required",
                ar: "الجنس مطلوب",
            },
            nationalityRequired: {
                en: "Nationality is required",
                ar: "الجنسية مطلوبة",
            },
        },
    },
    users: {
        deleted: {
            en: "User deleted successfully",
            ar: "تم حذف المستخدم بنجاح",
        },
        retrieved: {
            en: "Users retrieved successfully",
            ar: "تم استرجاع المستخدمين بنجاح",
        },
        errors: {
            notFound: {
                en: "User not found",
                ar: "لم يتم العثور على المستخدم",
            },
            deleteFailed: {
                en: "Failed to delete user",
                ar: "فشل في حذف المستخدم",
            },
            retrieveFailed: {
                en: "Failed to retrieve users",
                ar: "فشل في استرجاع المستخدمين",
            },
        },
        validation: {
            invalidUserType: {
                en: "Invalid user type",
                ar: "نوع المستخدم غير صالح",
            },
            invalidPlatform: {
                en: "Invalid platform",
                ar: "المنصة غير صالحة",
            },
        },
    },
    // POS
    pos: {
        created: {
            en: "POS created successfully",
            ar: "تم إنشاء نقطة البيع بنجاح",
        },
        updated: {
            en: "POS updated successfully",
            ar: "تم تحديث نقطة البيع بنجاح",
        },
        deleted: {
            en: "POS deleted successfully",
            ar: "تم حذف نقطة البيع بنجاح",
        },
        retrieved: {
            en: "POS retrieved successfully",
            ar: "تم استرجاع نقطة البيع بنجاح",
        },
        employeesRetrieved: {
            en: "Employees retrieved successfully",
            ar: "تم استرجاع الموظفين بنجاح",
        },
        errors: {
            retrieveEmployeesFailed: {
                en: "Failed to retrieve employees",
                ar: "فشل في استرجاع الموظفين",
            },
            notFound: {
                en: "POS not found",
                ar: "نقطة البيع غير موجودة",
            },
            alreadyExists: {
                en: "POS already exists",
                ar: "نقطة البيع موجودة بالفعل",
            },
            createFailed: {
                en: "Failed to create POS",
                ar: "فشل في إنشاء نقطة البيع",
            },
            updateFailed: {
                en: "Failed to update POS",
                ar: "فشل في تحديث نقطة البيع",
            },
            deleteFailed: {
                en: "Failed to delete POS",
                ar: "فشل في حذف نقطة البيع",
            },
            retrieveFailed: {
                en: "Failed to retrieve POS",
                ar: "فشل في استرجاع نقطة البيع",
            },
            branchNotFound: {
                en: "Branch not found",
                ar: "الفرع غير موجود",
            },
            employeeNotFound: {
                en: "Employee not found",
                ar: "الموظف غير موجود",
            },
            invalidPhoneNumber: {
                en: "Invalid Kuwait phone number format",
                ar: "تنسيق رقم الهاتف الكويتي غير صالح",
            },
        },
        validation: {
            nameRequired: {
                en: "POS name is required",
                ar: "اسم نقطة البيع مطلوب",
            },
            invalidEmail: {
                en: "Invalid email format",
                ar: "تنسيق البريد الإلكتروني غير صالح",
            },
            invalidPhoneNumber: {
                en: "Phone number must be in Kuwait format",
                ar: "يجب أن يكون رقم الهاتف بتنسيق كويتي",
            },
            invalidBranchId: {
                en: "Invalid branch ID",
                ar: "معرف الفرع غير صالح",
            },
            invalidEmployeeId: {
                en: "Invalid employee ID",
                ar: "معرف الموظف غير صالح",
            },
            invalidUsername: {
                en: "Username must be at least 3 characters",
                ar: "يجب أن يكون اسم المستخدم 3 أحرف على الأقل",
            },
            invalidPassword: {
                en: "Password must be at least 6 characters",
                ar: "يجب أن تكون كلمة المرور 6 أحرف على الأقل",
            },
            invalidEmployeeCount: {
                en: "Number of employees must be at least 1",
                ar: "يجب أن يكون عدد الموظفين 1 على الأقل",
            },
            employeesRequired: {
                en: "At least one employee is required",
                ar: "مطلوب موظف واحد على الأقل",
            },
            invalidId: {
                en: "Invalid ID format",
                ar: "تنسيق المعرف غير صالح",
            },
        },
    },
    posEffectiveUser: {
        created: {
            en: "POS effective user created successfully",
            ar: "تم إنشاء مستخدم نقطة البيع بنجاح",
        },
        updated: {
            en: "POS effective user updated successfully",
            ar: "تم تحديث مستخدم نقطة البيع بنجاح",
        },
        deleted: {
            en: "POS effective user deleted successfully",
            ar: "تم حذف مستخدم نقطة البيع بنجاح",
        },
        retrieved: {
            en: "POS effective user retrieved successfully",
            ar: "تم استرجاع مستخدم نقطة البيع بنجاح",
        },
        errors: {
            notFound: {
                en: "POS effective user not found",
                ar: "مستخدم نقطة البيع غير موجود",
            },
            createFailed: {
                en: "Failed to create POS effective user",
                ar: "فشل في إنشاء مستخدم نقطة البيع",
            },
            updateFailed: {
                en: "Failed to update POS effective user",
                ar: "فشل في تحديث مستخدم نقطة البيع",
            },
            deleteFailed: {
                en: "Failed to delete POS effective user",
                ar: "فشل في حذف مستخدم نقطة البيع",
            },
            retrieveFailed: {
                en: "Failed to retrieve POS effective user",
                ar: "فشل في استرجاع مستخدم نقطة البيع",
            },
            employeeNotFound: {
                en: "Employee not found",
                ar: "الموظف غير موجود",
            },
            posNotFound: {
                en: "POS not found",
                ar: "نقطة البيع غير موجودة",
            },
            emailAlreadyExists: {
                en: "Email already exists",
                ar: "البريد الإلكتروني موجود بالفعل",
            },
            usernameAlreadyExists: {
                en: "Username already exists",
                ar: "اسم المستخدم موجود بالفعل",
            },
            passwordsDoNotMatch: {
                en: "Passwords do not match",
                ar: "كلمات المرور غير متطابقة",
            },
            confirmPasswordRequired: {
                en: "Confirm password is required",
                ar: "تأكيد كلمة المرور مطلوب",
            },
        },
        validation: {
            employeeIdRequired: {
                en: "Employee ID is required",
                ar: "معرف الموظف مطلوب",
            },
            posIdRequired: {
                en: "POS ID is required",
                ar: "معرف نقطة البيع مطلوب",
            },
            emailRequired: {
                en: "Email is required",
                ar: "البريد الإلكتروني مطلوب",
            },
            invalidEmail: {
                en: "Invalid email format",
                ar: "تنسيق البريد الإلكتروني غير صالح",
            },
            phoneNumberRequired: {
                en: "Phone number is required",
                ar: "رقم الهاتف مطلوب",
            },
            invalidPhoneNumber: {
                en: "Phone number must be in Kuwait format",
                ar: "يجب أن يكون رقم الهاتف بتنسيق كويتي",
            },
            usernameRequired: {
                en: "Username is required",
                ar: "اسم المستخدم مطلوب",
            },
            invalidUsername: {
                en: "Username must be at least 3 characters",
                ar: "يجب أن يكون اسم المستخدم 3 أحرف على الأقل",
            },
            passwordRequired: {
                en: "Password is required",
                ar: "كلمة المرور مطلوبة",
            },
            invalidPassword: {
                en: "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
                ar: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل وتشمل حرفًا كبيرًا وحرفًا صغيرًا ورقمًا وحرفًا خاصًا",
            },
            confirmPasswordRequired: {
                en: "Confirm password is required",
                ar: "تأكيد كلمة المرور مطلوب",
            },
            passwordsDoNotMatch: {
                en: "Passwords do not match",
                ar: "كلمات المرور غير متطابقة",
            },
            invalidId: {
                en: "Invalid ID format",
                ar: "تنسيق المعرف غير صالح",
            },
        },
    },
    // Program Cards
    programCards: {
        created: {
            en: "Program card created successfully",
            ar: "تم إنشاء بطاقة البرنامج بنجاح",
        },
        updated: {
            en: "Program card updated successfully",
            ar: "تم تحديث بطاقة البرنامج بنجاح",
        },
        deleted: {
            en: "Program card deleted successfully",
            ar: "تم حذف بطاقة البرنامج بنجاح",
        },
        retrieved: {
            en: "Program card retrieved successfully",
            ar: "تم استرجاع بطاقة البرنامج بنجاح",
        },
        errors: {
            notFound: {
                en: "Program card not found",
                ar: "بطاقة البرنامج غير موجودة",
            },
            createFailed: {
                en: "Failed to create program card",
                ar: "فشل في إنشاء بطاقة البرنامج",
            },
            updateFailed: {
                en: "Failed to update program card",
                ar: "فشل في تحديث بطاقة البرنامج",
            },
            deleteFailed: {
                en: "Failed to delete program card",
                ar: "فشل في حذف بطاقة البرنامج",
            },
            retrieveFailed: {
                en: "Failed to retrieve program card",
                ar: "فشل في استرجاع بطاقة البرنامج",
            },
        },
        validation: {
            titleRequired: {
                en: "Title is required",
                ar: "العنوان مطلوب",
            },
            descriptionRequired: {
                en: "Description is required",
                ar: "الوصف مطلوب",
            },
            imageRequired: {
                en: "Image is required",
                ar: "الصورة مطلوبة",
            },
            invalidType: {
                en: "Invalid program type",
                ar: "نوع البرنامج غير صالح",
            },
        },
    },
};
//# sourceMappingURL=messages.js.map