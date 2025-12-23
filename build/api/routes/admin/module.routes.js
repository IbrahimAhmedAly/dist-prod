"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const module_controller_1 = require("@/api/controllers/admin/module.controller");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(module_controller_1.ModuleController);
router.get("/", controller.getModules);
exports.default = router;
//# sourceMappingURL=module.routes.js.map