import CrudController from "./base/CrudController.js";
import commandService from "../services/command.service.js";
import scheduledManager from "../managers/scheduledManager.js";

import {
    Command,
    Device,
    VoiceCommand
} from "../database/models/index.js";


class CommandController extends CrudController {

    constructor() {
        super(Command, {

            order: [
                ["sortOrder", "ASC"],
                ["name", "ASC"]
            ],

            searchFields: [
                "name",
                "description",
                "path"
            ],

            filterFields: {
                enabled: 'eq',
                deviceId: 'eq',
                method: 'eq',
                contentType: 'eq',
                bodyType: 'eq',
            },

            customFilters: {
                timeoutRange: (where, filters, Op) => {
                    if (filters.timeoutFrom || filters.timeoutTo) {
                        where.timeout = {};
                        if (filters.timeoutFrom) where.timeout[Op.gte] = filters.timeoutFrom;
                        if (filters.timeoutTo) where.timeout[Op.lte] = filters.timeoutTo;
                    }
                }
            },
        });
    }

    async execute(req, res, next) {
        try {
            const result = await commandService.execute(req.body);
            res.json({ success: true, data: result });
        } catch (e) {
            next(e);
        }
    }

    async cancelScheduled(req, res, next) {
        try {
            const { scheduleId } = req.params;
            const cancelled = scheduledManager.cancel(scheduleId);

            if (!cancelled) {
                return res.status(404).json({
                    success: false,
                    message: "Scheduled task not found"
                });
            }

            res.json({ success: true });
        } catch (e) {
            next(e);
        }
    }

    async cancelByCommand(req, res, next) {
        try {
            const { id } = req.params;
            const count = scheduledManager.cancelByCommand(id);
            res.json({ success: true, data: { cancelled: count } });
        } catch (e) {
            next(e);
        }
    }

    async listScheduled(req, res, next) {
        try {
            res.json({
                success: true,
                data: scheduledManager.list(req.params.id)
            });
        } catch (e) {
            next(e);
        }
    }

    async test(req, res, next) {
        try {
            const result =
                await commandService.test(
                    req.params.id,
                    req.body
                );
            res.json({
                success: true,
                data: result
            });
        } catch (e) {
            next(e);
        }
    }


    async history(req, res, next) {
        try {
            const result =
                await commandService.history(
                    req.params.id,
                    req.query
                );


            res.json({
                success: true,
                data: result
            });
        } catch (e) {
            next(e);
        }
    }
}



export default new CommandController();