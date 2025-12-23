"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const age_group_controller_1 = require("@/api/controllers/program/age-group.controller");
const router = (0, express_1.Router)();
const ageGroupSettingController = tsyringe_1.container.resolve(age_group_controller_1.AgeGroupSettingController);
// router.use(authenticate);
/**
 * @route GET /api/age-groups/all
 * @desc Get all age group settings without pagination
 * @access Private
 */
router.get("/all", ageGroupSettingController.getAllAgeGroupSettings);
/**
 * @route GET /api/age-groups/:id
 * @desc Get a single age group setting by ID
 * @access Private
 */
router.get("/:id", ageGroupSettingController.getAgeGroupSettingById);
/**
 * @route POST /api/age-groups
 * @desc Create a new age group setting
 * @access Private
 */
router.post("/", ageGroupSettingController.createAgeGroupSetting);
/**
 * @route PUT /api/age-groups/:id
 * @desc Update an age group setting
 * @access Private
 */
router.put("/:id", ageGroupSettingController.updateAgeGroupSetting);
/**
 * @route DELETE /api/age-groups/:id
 * @desc Delete an age group setting
 * @access Private
 */
router.delete("/:id", ageGroupSettingController.deleteAgeGroupSetting);
exports.default = router;
//# sourceMappingURL=age-groups.routes.js.map