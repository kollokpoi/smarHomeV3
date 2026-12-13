import requestManager from "../../managers/requestManager.js";
import deviceManager from "../../managers/deviceManager.js";
import subscriptionManager from "../../managers/subscriptionManager.js";

export default function response(socket, packet) {
    if (!packet.id) {
        return;
    }

    const deviceId = deviceManager.sockets.get(socket);
    const request = requestManager.requests.get(packet.id);
    requestManager.resolve(
        packet.id,
        {
            success:
                packet.success,
            data:
                packet.payload,
            error:
                packet.error
        }
    );
    if ((request?.cast || packet.cast) && deviceId) {
        subscriptionManager.publish(deviceId, {
            type: 'event',
            event:packet.event,
            payload: packet.payload,
        }, request?.clientSocket);
    }
}