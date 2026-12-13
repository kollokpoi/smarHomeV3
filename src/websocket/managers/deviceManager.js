import requestManager from "./requestManager.js";
import logger from "../../utils/logger.js";

class DeviceManager {
    constructor() {
        this.devices = new Map();
        this.sockets = new Map();
        this.meta = new Map();
    }

    register(deviceId, socket, data = {}) {
        const oldSocket = this. devices.get(deviceId);
        if (oldSocket && oldSocket !== socket) {
            this.sockets.delete(oldSocket);
            oldSocket.close();
        }
        logger.info(
            `Подключение устройства`
        );
        this.devices.set(
            deviceId,
            socket
        );

        this.sockets.set(
            socket,
            deviceId
        );
        logger.info(`Устройства ${JSON.stringify([...this.devices.keys()])}`);
        this.meta.set(
            deviceId,
            {
                ...data,
                connectedAt: Date.now(),
                lastSeenAt: Date.now(),
                online: true
            }
        );
        return true;
    }

    disconnect(socket) {
        const deviceId = this.sockets.get(socket);
        if (!deviceId) {
            return;
        }

        this.devices.delete(deviceId);
        this.sockets.delete(socket);

        const meta = this.meta.get(deviceId);
        if (meta) {

            meta.online = false;
            meta.lastSeenAt = Date.now();

        }

        requestManager.rejectDeviceRequests(
            deviceId,
            "Device disconnected"
        );
    }

    heartbeat(deviceId) {
        const meta = this.meta.get(deviceId);
        if (!meta) {
            return;
        }

        meta.lastSeenAt = Date.now();
        meta.online = true;
    }

    getSocket(deviceId) {
        return this.devices.get(deviceId);
    }

    isOnline(deviceId) {
        const socket = this.devices.get(deviceId);
        return Boolean(
            socket &&
            socket.readyState === 1
        );
    }

    getDevice(deviceId) {
        return this.meta.get(deviceId);
    }

    getAll() {
        return [
            ...this.meta.entries()
        ].map(([id, data]) => ({
            id,
            ...data
        }));
    }

    send(deviceId, packet) {
        const socket = this.devices.get(deviceId);

        if (
            !socket ||
            socket.readyState !== 1
        ) {
            throw new Error(
                "Device offline"
            );
        }

        socket.send(
            JSON.stringify(packet)
        );
    }

    async request(deviceId, action, client, payload = {}, timeout = 50000, cast = false) {
        const id = crypto.randomUUID();

        const packet = {
            id,
            type: "request",
            action,
            payload
        };

        this.send(
            deviceId,
            packet
        );

        const promise =
            requestManager.create(
                id,
                deviceId,
                client,
                timeout,
                cast
            );

        return await promise;
    }
}


export default new DeviceManager();