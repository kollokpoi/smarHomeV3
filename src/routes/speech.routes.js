import { Router } from "express";
import controller from '../controllers/speech.controller.js'
import multer from "multer";

const router = Router();
const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});

router.post('/recognize', upload.single('audio'), controller.recognize);
router.post('/recognize-base64', controller.recognizeBase64);
router.get('/status', controller.getStatus);

export default router;