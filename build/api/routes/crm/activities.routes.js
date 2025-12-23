"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const activities_controller_1 = require("@/api/controllers/crm/activities.controller");
const activitytypes_controller_1 = require("@/api/controllers/crm/activitytypes.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const activities_validation_1 = require("@/api/validators/crm/activities.validation");
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
const activitiesController = tsyringe_1.container.resolve(activities_controller_1.ActivitiesController);
const activityTypesController = tsyringe_1.container.resolve(activitytypes_controller_1.ActivityTypesController);
// Status update validation schema
const updateStatusSchema = (lang = "en") => {
    return zod_1.z.object({
        status: zod_1.z.nativeEnum(client_1.ActivityStatus, {
            errorMap: () => ({
                message: lang === "ar" ? "حالة غير صالحة" : "Invalid status",
            }),
        }),
    });
};
router.use(validateLanguage_1.validateLanguage);
// ============= ACTIVITY TYPE ROUTES =============
router.get("/types", activityTypesController.getActivityTypes);
router.get("/types/:id", activityTypesController.getActivityTypeById);
router.post("/types", (0, validateRequest_1.validateRequest)(activities_validation_1.createActivityTypeSchema), activityTypesController.createActivityType);
router.put("/types/:id", (0, validateRequest_1.validateRequest)(activities_validation_1.updateActivityTypeSchema), activityTypesController.updateActivityType);
router.delete("/types/:id", activityTypesController.deleteActivityType);
// ============= ACTIVITY ROUTES =============
router.get("/", activitiesController.getActivities);
router.get("/:id", activitiesController.getActivityById);
router.post("/", (0, validateRequest_1.validateRequest)(activities_validation_1.createActivitySchema), activitiesController.createActivity);
router.put("/:id", (0, validateRequest_1.validateRequest)(activities_validation_1.updateActivitySchema), activitiesController.updateActivity);
router.delete("/:id", activitiesController.deleteActivity);
exports.default = router;
//# sourceMappingURL=activities.routes.js.map