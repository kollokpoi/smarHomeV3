import axios from "axios";

import {
    Command,
    Device,
    CommandExecution
} from "../database/models/index.js";
import crypto from 'crypto';
import scheduledManager from '../managers/scheduledManager.js';
import { httpRequest } from "../helpers/httpRequest.js";
import { buildDeviceUrl } from "../helpers/buildDeviceUrl.js";
import { toRecord, toSearchParams, toBody } from '../helpers/keyValue.js'

class CommandService {
    async execute({ commandId: id, delay = 0, payload = {} }) {
        const command = await Command.findByPk(id);

        if (!command) {
            return res.status(404).json({
                success: false,
                message: "Not found"
            });
        }

        if (delay <= 0) {
            return await this.executeNow({ commandId: id, payload });
        }

        const scheduleId = crypto.randomUUID();

        scheduledManager.schedule(
            scheduleId,
            command.deviceId,
            id,
            delay,
            payload,
            () => this.executeNow({ commandId: id, payload })
        ).catch(err => {
            console.error(`[Scheduled ${scheduleId}]`, err.message);
        });

        return {
            scheduled: true,
            scheduleId,
            executesAt: Date.now() + delay,
        };
    }

    async executeNow({ commandId: id, payload = {} }) {
        const command = await Command.findByPk(id, {
            include: [{ model: Device, as: 'device' }],
        })
        if (!command) throw new Error('Command not found')

        const device = command.device
        if (!device) throw new Error('Device not found')

        const startedAt = new Date()

        const url = buildDeviceUrl(device, command.path, toRecord(command.pathParams))

        const requestConfig = {
            method: command.method,
            url,
            headers: toRecord(command.headers),
            query: toSearchParams(command.query),
            body: command.bodyType === 'NONE' ? undefined : toBody(command.body, command.bodyType),
            timeout: command.timeout,
        }

        try {
            const result = await httpRequest(requestConfig)
            const finishedAt = new Date()
            const duration = finishedAt - startedAt

            await CommandExecution.create({
                commandId: command.id,
                success: result.ok,
                status: result.status,
                duration,
                request: requestConfig,
                response: result.data,
            })

            await command.update({
                callCount: command.callCount + 1,
                lastCalledAt: finishedAt,
                lastDuration: duration,
                lastStatus: result.status,
                lastResponse: result.data,
                lastError: null,
            })

            await device.update({
                lastCalledAt: finishedAt,
                isOnline: true,
                lastSeenAt: finishedAt,
            })

            return {
                status: result.status,
                deviceResponse: result.data,
                duration,
            }
        } catch (error) {
            const finishedAt = new Date()
            const duration = finishedAt - startedAt

            await CommandExecution.create({
                commandId: command.id,
                success: false,
                duration,
                request: { error: error.message },
                error: error.message,
            })

            await command.update({
                callCount: command.callCount + 1,
                lastCalledAt: finishedAt,
                lastDuration: duration,
                lastError: error.message,
            })

            throw error
        }
    }

    async test(id, payload = {}) {
        return this.execute(
            id,
            payload
        );
    }

    async history(id, query = {}) {
        const page =
            Number(query.page) || 1;
        const limit =
            Number(query.limit) || 20;

        return CommandExecution.findAndCountAll({
            where: {
                commandId: id
            },

            order: [
                ["createdAt", "DESC"]
            ],
            limit,
            offset:
                (page - 1) * limit
        });
    }
}


export default new CommandService();