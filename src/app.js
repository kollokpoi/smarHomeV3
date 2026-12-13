import express from "express";
import cors from "cors";
import path from 'path'
import { fileURLToPath } from 'url'

import deviceRoutes from "./routes/device.routes.js";
import commandRoutes from "./routes/command.routes.js";
import voiceCommandRoutes from "./routes/voiceCommand.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import speechRoutes from "./routes/speech.routes.js"

const app = express();
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(cors()); 

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Smart Home API"
  });
});

app.use("/api/devices", deviceRoutes);
app.use("/api/recognizer", speechRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/commands", commandRoutes);
app.use("/api/voice-commands", voiceCommandRoutes);

app.use('/static', express.static(path.join(__dirname, '../uploads')))

export default app;