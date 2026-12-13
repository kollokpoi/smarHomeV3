import deviceManager from "../../managers/deviceManager.js";

export default function heartbeat(socket, packet) {
    const deviceId =
        deviceManager.sockets.get(socket);
    if (!deviceId) {
        return;
    }

    deviceManager.heartbeat(
        deviceId
    );
}