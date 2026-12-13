export function encode(packet) {
    return JSON.stringify(packet);
}

export function send(socket, packet) {
    if (
        socket.readyState !== 1
    ) {
        return false;
    }
    socket.send(
        encode(packet)
    );
    return true;
}