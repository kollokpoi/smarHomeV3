import { Router } from "express";
import controller from "../controllers/voiceCommand.controller.js";
import validate from "../middlewares/validate.js";
import multer from "multer";
import {
    createVoiceCommandSchema,
    updateVoiceCommandSchema
} from "../validators/voiceCommand.validator.js";

const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});

const router = Router();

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
    validate(createVoiceCommandSchema),
    controller.create
);

router.post(
    "/process",
    upload.single('audio'),
    controller.process
);

router.patch(
    "/:id",
    validate(updateVoiceCommandSchema),
    controller.update
);
router.delete(
    "/:id",
    controller.delete
);



export default router;