"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const goalType_controller_1 = require("@/api/controllers/hr/goalType.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const goal_type_validation_1 = require("@/api/validators/hr/goal-type.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(goalType_controller_1.GoalTypeController);
router.use(validateLanguage_1.validateLanguage);
// Get all goal types with optional filtering
router.get("/", controller.getGoalTypes);
// Get goal type by ID
router.get("/:id", controller.getGoalTypeById);
// Create a new goal type
router.post("/", (0, validateRequest_1.validateRequest)(goal_type_validation_1.createGoalTypeSchema), controller.createGoalType);
// Update an existing goal type
router.put("/:id", (0, validateRequest_1.validateRequest)(goal_type_validation_1.updateGoalTypeSchema), controller.updateGoalType);
// Delete a goal type
router.delete("/:id", controller.deleteGoalType);
exports.default = router;
//# sourceMappingURL=goal-type.routes.js.map