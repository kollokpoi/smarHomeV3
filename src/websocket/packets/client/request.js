import deviceManager from "../../managers/deviceManager.js";
import { send } from "../../protocol/encoder.js";


export default async function request(socket, packet) {
    if (!packet.deviceId) {
        send(socket, {
            type:"error",
            id:packet.id,
            success:false,
            error:"deviceId required"
        });
        return;
    }

    if (!packet.action) {
        send(socket, {
            type:"error",
            id:packet.id,
            success:false,
            error:"action required"
        });
        return;
    }

    try {
        const result =
            await deviceManager.request(
                packet.deviceId,
                packet.action,
                socket,
                packet.payload || {}
            );


        send(socket, {
            type:"response",
            id:packet.id,
            ...result
        });

    } catch(error) {
        console.error('[request] REJECTED', packet.id, error.message);
        send(socket, {
            type:"error",
            id:packet.id,
            success:false,
            error:error.message
        });
    }
}