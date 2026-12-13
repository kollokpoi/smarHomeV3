import { WebSocketServer } from "ws";

import routeConnection from "./router.js";

export default function initWebSocket(server) {
    const wss = new WebSocketServer({
        server
    });

    wss.on(
        "connection",
        routeConnection
    );

    return wss;
}