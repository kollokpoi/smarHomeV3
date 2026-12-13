import { handleDeviceConnection } from "./handlers/device.handler.js";
import { handleClientConnection } from "./handlers/client.handler.js";

export default function routeConnection(socket, request) {
    switch (request.url) {
        case "/ws/device":
            handleDeviceConnection(socket);
            break;

        case "/ws/client":
            handleClientConnection(socket);
            break;

        default:
            socket.close(
                1008,
                "Unknown websocket endpoint"
            );
    }
}