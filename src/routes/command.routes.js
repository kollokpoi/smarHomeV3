import { Router } from "express";
import controller from "../controllers/command.controller.js";
import validate from "../middlewares/validate.js";
import {
    createCommandSchema,
    updateCommandSchema
} from "../validators/command.validator.js";

const router = Router();


router.delete("/scheduled/:scheduleId", controller.cancelScheduled);
router.post("/execute", controller.execute);


router.get("/:id/scheduled", controller.listScheduled);
router.delete("/:id/scheduled", controller.cancelByCommand);
router.post("/:id/test", controller.test);
router.get("/:id/history", controller.history);


router.get("/", controller.list);
router.post("/", validate(createCommandSchema), controller.create);
router.get("/:id", controller.get);
router.patch("/:id", validate(updateCommandSchema), controller.update);
router.delete("/:id", controller.delete);

export default router;