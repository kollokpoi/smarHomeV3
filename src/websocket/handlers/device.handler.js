import { decode } from "../protocol/decoder.js";
import handlers from "../packets/device/index.js";
import binary from "../packets/device/binary.js";
import deviceManager from "../managers/deviceManager.js";

export function handleDeviceConnection(socket) {
    socket.on("message", async (raw, isBinary) => {

        if (isBinary) {
            await binary(socket, raw);
            return;
        }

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
        deviceManager.disconnect(socket);
    });

    socket.on("error", () => {
        deviceManager.disconnect(socket);
    });
}