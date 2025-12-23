"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/api/routes/hr/goal.routes.ts
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const goal_controller_1 = require("@/api/controllers/hr/goal.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const goal_validation_1 = require("@/api/validators/hr/goal.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(goal_controller_1.GoalController);
router.use(validateLanguage_1.validateLanguage);
// Get all goals with optional filtering
router.get("/", controller.getGoals);
// Get goal by ID
router.get("/:id", controller.getGoalById);
// Create a new goal
router.post("/", (0, validateRequest_1.validateRequest)(goal_validation_1.createGoalSchema), controller.createGoal);
// Update an existing goal
router.put("/:id", (0, validateRequest_1.validateRequest)(goal_validation_1.updateGoalSchema), controller.updateGoal);
// Delete a goal
router.delete("/:id", controller.deleteGoal);
exports.default = router;
//# sourceMappingURL=goal.routes.js.map