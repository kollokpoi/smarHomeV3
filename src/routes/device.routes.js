import { Router } from "express";

import controller from "../controllers/device.controller.js";
import validate from "../middlewares/validate.js";

import {
    createDeviceSchema,
    updateDeviceSchema
} from "../validators/device.validator.js";


const router = Router();

router.get("/:id/scheduled", controller.listScheduled);
router.delete("/:id/scheduled", controller.cancelByDevice);

router.get(
    "/",
    controller.list
);
router.get(
    "/:id",
    controller.get
);
router.post(
    "/",
    validate(createDeviceSchema),
    controller.create
);


router.patch(
    "/:id",
    validate(updateDeviceSchema),
    controller.update
);
router.delete(
    "/:id",
    controller.delete
);

router.post(
    "/:id/proxy",
    controller.proxy
);
router.post(
    "/:id/ping",
    controller.ping
);
router.post(
    "/:id/restart",
    controller.restart
);


export default router;