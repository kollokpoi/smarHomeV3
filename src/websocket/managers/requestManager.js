class RequestManager {

    constructor() {
        this.requests = new Map();
    }

    create(
        id,
        deviceId,
        client,
        timeout = 50000,
        cast = false
    ) {

        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                this.requests.delete(id);
                reject(
                    new Error(
                        "Request timeout"
                    )
                );
            }, timeout);

            this.requests.set(
                id,
                {
                    deviceId,
                    resolve,
                    reject,
                    timer,
                    cast,
                    client
                }
            );
        });
    }

    resolve(
        id,
        data
    ) {
        const request = this.requests.get(id);

        if (!request) {
            return false;
        }

        clearTimeout(
            request.timer
        );

        this.requests.delete(id);
        request.resolve(
            data
        );

        return true;
    }

    reject(
        id,
        error
    ) {
        const request =
            this.requests.get(id);
        if (!request) {
            return false;
        }

        clearTimeout(
            request.timer
        );
        this.requests.delete(id);

        request.reject(
            new Error(error)
        );
        return true;
    }

    rejectDeviceRequests(
        deviceId,
        error
    ) {
        for (
            const [id, request]
            of this.requests
        ) {
            if (
                request.deviceId === deviceId
            ) {
                clearTimeout(
                    request.timer
                );

                this.requests.delete(
                    id
                );

                request.reject(
                    new Error(error)
                );
            }
        }
    }

    has(id) {
        return this.requests.has(id);
    }

    size() {
        return this.requests.size;
    }
}

export default new RequestManager();