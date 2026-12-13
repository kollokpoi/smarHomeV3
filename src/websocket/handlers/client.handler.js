import { decode } from "../protocol/decoder.js";

import handlers from "../packets/client/index.js";

import clientManager from "../managers/clientManager.js";
import subscriptionManager from "../managers/subscriptionManager.js";

export function handleClientConnection(socket) {
    clientManager.register(socket);

    socket.on("message", async raw => {
        const packet = decode(raw);
        if (!packet) {
            return;
        }

        const handler = handlers[packet.type];
        if (!handler) {
            socket.send(JSON.stringify({
                type: "error",
                message: `Unknown packet type "${packet.type}"`
            }));
            return;
        }

        try {
            await handler(socket, packet);
        } catch (error) {
            socket.send(JSON.stringify({
                type: "error",
                message: error.message
            }));
        }
    });

    socket.on("close", () => {
        subscriptionManager.removeClient(socket);
        clientManager.disconnect(socket);
    });

    socket.on("error", () => {
        subscriptionManager.removeClient(socket);
        clientManager.disconnect(socket);
    });
}