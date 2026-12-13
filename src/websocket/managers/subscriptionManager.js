class SubscriptionManager {

    constructor() {
        this.subscriptions = new Map();
        this.clients = new Map();
    }

    subscribe(
        deviceId,
        socket
    ) {
        if (
            !this.subscriptions.has(deviceId)
        ) {
            this.subscriptions.set(
                deviceId,
                new Set()
            );
        }

        this.subscriptions
            .get(deviceId)
            .add(socket);

        if (
            !this.clients.has(socket)
        ) {
            this.clients.set(
                socket,
                new Set()
            );
        }
        this.clients
            .get(socket)
            .add(deviceId);
    }

    unsubscribe(
        deviceId,
        socket
    ) {
        const subscribers =
            this.subscriptions.get(deviceId);

        if (subscribers) {
            subscribers.delete(socket);
            if (
                subscribers.size === 0
            ) {
                this.subscriptions.delete(
                    deviceId
                );
            }
        }

        const clientDevices =
            this.clients.get(socket);

        if (clientDevices) {
            clientDevices.delete(
                deviceId
            );

            if (
                clientDevices.size === 0
            ) {
                this.clients.delete(
                    socket
                );
            }
        }
    }

    removeClient(socket) {
        const devices =
            this.clients.get(socket);
        if (!devices) {
            return;
        }

        for (const deviceId of devices) {
            const subscribers =
                this.subscriptions.get(deviceId);

            if (subscribers) {
                subscribers.delete(
                    socket
                );

                if (
                    subscribers.size === 0
                ) {

                    this.subscriptions.delete(
                        deviceId
                    );
                }
            }
        }
        this.clients.delete(
            socket
        );
    }

    publish(
        deviceId,
        packet, 
        excludeSocket = null
    ) {
        const subscribers =
            this.subscriptions.get(deviceId);

        if (!subscribers) {
            return;
        }

        const data =
            JSON.stringify({
                deviceId,
                ...packet
            });

        for (
            const socket
            of subscribers
        ) {
            if (socket === excludeSocket) continue;
            if (
                socket.readyState === 1
            ) {
                socket.send(
                    data
                );
            }
            else {

                this.unsubscribe(
                    deviceId,
                    socket
                );
            }
        }
    }

    getSubscribers(
        deviceId
    ) {
        return (
            this.subscriptions.get(deviceId)
            || new Set()
        );
    }

    count(
        deviceId
    ) {
        return (
            this.subscriptions.get(deviceId)
                ?.size
            || 0
        );
    }
}


export default new SubscriptionManager();