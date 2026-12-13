import { createServer } from "node:http";

import app from "./app.js";
import initWebSocket from "./websocket/index.js";

const server = createServer(app);

initWebSocket(server);

export default server;