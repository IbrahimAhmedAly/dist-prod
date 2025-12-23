"use strict";
// src/api/routes/user/user.routes.ts
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const user_controller_1 = require("@/api/controllers/users/user.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const user_validator_1 = require("@/api/validators/users/user.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(user_controller_1.UserController);
router.delete("/:id", controller.deleteUser);
router.get("/:id", controller.getUserById);
router.get("/", (0, validateRequest_1.validateRequest)(user_validator_1.userListQuerySchema), controller.getAllUsers);
exports.default = router;
//# sourceMappingURL=user.routes.js.map