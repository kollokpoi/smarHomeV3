import CrudController from "./base/CrudController.js";
import deviceService from "../services/device.service.js";
import scheduledManager from "../managers/scheduledManager.js";

import { Device } from "../database/models/index.js";


class DeviceController extends CrudController {

    constructor() {
        super(Device, {
            order: [["sortOrder", "ASC"], ["name", "ASC"]],
            searchFields: ["name", "host"],

            filterFields: {
                isOnline: 'eq',
            },

            customFilters: {
                portRange: (where, filters, Op) => {
                    if (filters.portFrom || filters.portTo) {
                        where.port = {};
                        if (filters.portFrom) where.port[Op.gte] = filters.portFrom;
                        if (filters.portTo) where.port[Op.lte] = filters.portTo;
                    }
                },
                site: (where, filters, Op) => {
                    if (filters.site) {
                        where.site = { [Op.iLike]: `%${filters.site}%` };
                    }
                }
            }
        });
    }

    async ping(req, res, next) {
        try {

            const result = await deviceService.ping(
                req.params.id
            );

            res.json({
                success: true,
                data: result
            });

        } catch (e) {
            next(e);
        }
    }

    async restart(req, res, next) {
        try {

            await deviceService.restart(
                req.params.id
            );

            res.json({
                success: true
            });

        } catch (e) {
            next(e);
        }
    }

    async proxy(req, res, next) {
        try {

            const { id } = req.params;
            const { method, path, headers, query, body, timeout } = req.body;

            if (!method || !path) {
                return res.status(400).json({
                    success: false,
                    message: "method and path required"
                });
            }

            const allowedMethods = ["GET", "POST", "PUT", "PATCH", "DELETE"];
            if (!allowedMethods.includes(method)) {
                return res.status(400).json({
                    success: false,
                    message: `method must be one of: ${allowedMethods.join(", ")}`
                });
            }

            const result = await deviceService.proxy(id, {
                method,
                path,
                headers: headers || {},
                query: query || {},
                body,
                timeout: timeout || 10000
            });

            res.json({
                success: true,
                data: result
            });

        } catch (e) {
            next(e);
        }
    }

    async cancelByDevice(req, res, next) {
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
                data: scheduledManager.listByDevice(req.params.id)
            });
        } catch (e) {
            next(e);
        }
    }
}


export default new DeviceController();