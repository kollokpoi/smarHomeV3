import deviceManager from "../../managers/deviceManager.js";
import subscriptionManager from "../../managers/subscriptionManager.js";


export default function event(socket, packet) {
    const deviceId =
        deviceManager.sockets.get(socket);

    if (!deviceId) {
        return;
    }

    subscriptionManager.publish(
        deviceId,
        {
            type:"event",
            event:packet.event,
            payload:packet.payload || {}
        }
    );
}