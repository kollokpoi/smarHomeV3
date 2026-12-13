import { z } from "zod";

export const createDeviceSchema = z.object({
    name: z.string().trim().min(1).max(255),

    hardwareId: z
        .string()
        .trim()
        .transform((val) => (val === '' ? null : val))
        .nullable()
        .optional(),


    type: z.enum([
        'NONE',
        "BASE",
        "CAMERA",
        "LIGHTER",
    ])
        .default("BASE"),

    description: z.string().trim().nullable().optional(),

    icon: z.string().trim().nullable().optional(),

    host: z.string().trim().min(1),

    site: z.string().trim().nullable().optional(),

    port: z.number().int().min(1).max(65535).default(80),

    sortOrder: z.number().int().default(0),
});

export const updateDeviceSchema = createDeviceSchema.partial();