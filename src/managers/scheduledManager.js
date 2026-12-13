// managers/scheduledManager.js
class ScheduledManager {
    constructor() {
        this.tasks = new Map();
    }

    schedule(id, deviceId, commandId, delay, payload, executor) {
        return new Promise((resolve, reject) => {
            const scheduledAt = Date.now();
            const timer = setTimeout(async () => {
                this.tasks.delete(id);
                try {
                    const result = await executor();
                    resolve(result);
                } catch (err) {
                    reject(err);
                }
            }, delay);

            this.tasks.set(id, {
                id,
                deviceId,
                commandId,
                delay,
                payload,
                timer,
                scheduledAt,
                resolve,
                reject,
            });
        });
    }

    cancel(id) {
        const task = this.tasks.get(id);
        if (!task) return false;

        clearTimeout(task.timer);
        this.tasks.delete(id);
        task.reject(new Error("Scheduled execution cancelled"));
        return true;
    }

    cancelByCommand(commandId) {
        let count = 0;
        for (const [id, task] of this.tasks) {
            if (task.commandId === commandId) {
                clearTimeout(task.timer);
                this.tasks.delete(id);
                task.reject(new Error("Scheduled execution cancelled"));
                count++;
            }
        }
        return count;
    }

    cancelByDevice(deviceId) {
        let count = 0;
        for (const [id, task] of this.tasks) {
            if (task.deviceId === deviceId) {
                clearTimeout(task.timer);
                this.tasks.delete(id);
                task.reject(new Error("Scheduled execution cancelled"));
                count++;
            }
        }
        return count;
    }


    list(commandId) {
        const all = [...this.tasks.values()];
        const filtered = commandId ? all.filter(t => t.commandId === commandId) : all;
        return filtered.map(t => ({
            id: t.id,
            deviceId: t.deviceId,
            commandId: t.commandId,
            delay: t.delay,
            scheduledAt: t.scheduledAt,
            executesAt: t.scheduledAt + t.delay,
            payload: t.payload,
        }));
    }

    listByDevice(deviceId) {
        const all = [...this.tasks.values()];
        const filtered = deviceId ? all.filter(t => t.deviceId === deviceId) : all;
        return filtered.map(t => ({
            id: t.id,
            deviceId: t.deviceId,
            commandId: t.commandId,
            delay: t.delay,
            scheduledAt: t.scheduledAt,
            executesAt: t.scheduledAt + t.delay,
            payload: t.payload,
        }));
    }

    get(id) {
        return this.tasks.get(id) || null;
    }

    count() {
        return this.tasks.size;
    }
}

export default new ScheduledManager();