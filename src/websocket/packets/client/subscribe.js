import subscriptionManager from "../../managers/subscriptionManager.js";
import deviceManager from "../../managers/deviceManager.js";
import { send } from "../../protocol/encoder.js";


export default function subscribe(socket, packet) {
    if (!packet.deviceId) {
        send(socket, {
            type: "error",
            success: false,
            error: "deviceId required"
        });
        return;
    }

    subscriptionManager.subscribe(
        packet.deviceId,
        socket
    );

    send(socket, {
        id: packet.id,
        type: "response",
        success: true,
        data: {
            deviceId: packet.deviceId,
            online:
                deviceManager.isOnline(
                    packet.deviceId
                )
        }
    });
}