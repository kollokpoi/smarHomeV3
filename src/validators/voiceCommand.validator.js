import { z } from "zod";


export const createVoiceCommandSchema = z.object({

    commandId: z.string().uuid(),

    text: z.string()
        .trim()
        .min(1)
        .max(255),

    enabled: z.boolean()
        .default(true),

    usageCount: z.number()
        .int()
        .default(0),

    sortOrder: z.number()
        .int()
        .default(0),
});


export const updateVoiceCommandSchema =
    createVoiceCommandSchema.partial();