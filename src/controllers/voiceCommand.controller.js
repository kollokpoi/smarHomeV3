import CrudController from "./base/CrudController.js";
import speechRecognizer from "../services/speech.service.js"

import {
    Command,
    Device,
    VoiceCommand
} from "../database/models/index.js";
import { getBestCommand } from "../helpers/getBestCommand.js";
import commandService from "../services/command.service.js";


class VoiceCommandController extends CrudController {

    constructor() {
        super(VoiceCommand, {
            order: [
                ["sortOrder", "ASC"],
            ],

            filterFields: {
                enabled: 'eq',
                commandId: 'eq',
            },

            customFilters: {
                usageCountRange: (where, filters, Op) => {
                    if (filters.usageCountFrom || filters.usageCountTo) {
                        where.usageCount = {};
                        if (filters.usageCountFrom) where.usageCount[Op.gte] = filters.usageCountFrom;
                        if (filters.usageCountTo) where.usageCount[Op.lte] = filters.usageCountTo;
                    }
                }
            },

            searchFields: [
                "text",
            ],
        });
    }

    async process(req, res, next) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    error: "No audio file provided",
                });
            }

            const text = await speechRecognizer.recognize(req.file.buffer);
            const cleanText = text.toLowerCase().trim();
            const words = cleanText.split(/\s+/);

            const voiceCommands = await VoiceCommand.findAll({
                where: {
                    enabled: true,
                },
                include: [
                    {
                        model: Command,
                        as: "command",
                        required: true,
                    },
                ],
            });
            const bestCommand = getBestCommand(voiceCommands, words);
            if (!bestCommand) {
                return res.status(404).json({
                    success: false,
                    message: `Команда "${text}" не найдена`,
                });
            }
            const executeResult = await commandService.executeNow({ commandId: bestCommand.commandId })
            res.json({ success: true, data: executeResult });
        } catch (error) {
            next(error);
        }
    }
}



export default new VoiceCommandController();