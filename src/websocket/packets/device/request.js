import { send } from "../../protocol/encoder.js";


export default async function request(socket, packet) {
    if (!packet.action) {
        send(socket, {
            type:"response",
            id: packet.id,
            success:false,
            error:"action required"
        });
        return;
    }

    send(socket, {
        type:"response",
        id:packet.id,
        success:true
    });
}