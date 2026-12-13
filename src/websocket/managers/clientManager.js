class ClientManager {
    constructor() {
        this.clients = new Set();
    }

    register(socket) {
        this.clients.add(socket);
    }

    disconnect(socket) {
        this.clients.delete(socket);
    }

    getAll() {
        return [
            ...this.clients
        ];
    }

    count() {
        return this.clients.size;
    }

    send(socket, packet) {
        if (
            socket.readyState !== 1
        ) {
            return false;
        }
        socket.send(
            JSON.stringify(packet)
        );

        return true;
    }

    broadcast(packet) {
        const data = JSON.stringify(packet);

        for (const client of this.clients) {
            if (
                client.readyState === 1
            ) {
                client.send(data);
            }
        }
    }
}

export default new ClientManager();