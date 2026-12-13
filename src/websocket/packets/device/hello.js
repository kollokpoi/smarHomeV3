import deviceManager from "../../managers/deviceManager.js";
import { send } from "../../protocol/encoder.js";
import { Device } from "../../../database/models/index.js";

export default async function hello(socket, packet) {
    try {
        if (!packet.payload.deviceId) {
            send(socket, {
                type: "response",
                success: false,
                error: "deviceId required"
            });
            return;
        }

        const device = await Device.findOne({
            where: {
                hardwareId: packet.payload.deviceId
            }
        });

        if (!device) {
            send(socket, {
                type: "hello",
                success: false,
                error: "Device not found"
            });
            return;
        }

        deviceManager.register(
            device.id,
            socket,
            {
                name: packet.payload.name,
                version: packet.payload.version,
                capabilities: packet.payload.capabilities || []
            }
        );

        device.update({
            lastCalledAt:
                new Date(),
            isOnline:
                true,

            lastSeenAt:
                new Date()
        })

        send(socket, {
            type: "hello",
            success: true,
            serverTime: Date.now(),
            deviceId: device.id
        });
    } catch (error) {
        send(socket, {
            type: "hello",
            success: false,
            error: error.message
        });
    }
}