import subscriptionManager from "../../managers/subscriptionManager.js";
import { send } from "../../protocol/encoder.js";


export default function unsubscribe(socket, packet) {
    if (!packet.deviceId) {
        send(socket, {
            type:"error",
            success:false,
            error:"deviceId required"
        });
        return;
    }

    subscriptionManager.unsubscribe(
        packet.deviceId,
        socket
    );

    send(socket, {
        type:"response",
        success:true
    });
}