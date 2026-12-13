import { z } from "zod";

const keyValueItem = z.object({
    key: z.string(),
    value: z.string(),
})

export const createCommandSchema = z.object({

    deviceId: z.string().uuid(),

    name: z.string()
        .trim()
        .min(1)
        .max(255),

    description: z.string()
        .nullable()
        .optional(),

    icon: z.string()
        .nullable()
        .optional(),


    enabled: z.boolean()
        .default(true),


    sortOrder: z.number()
        .int()
        .default(0),


    method: z.enum([
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS",
        "HEAD"
    ]).default("GET"),


    path: z.string()
        .min(1),


    timeout: z.number()
        .int()
        .min(100)
        .max(60000)
        .default(5000),


    contentType: z.string()
        .default("application/json"),


    bodyType: z.enum([
        "NONE",
        "JSON",
        "TEXT",
        "FORM",
        "URLENCODED",
        "XML"
    ])
        .default("NONE"),


    headers: z.array(keyValueItem).default([]),
    query: z.array(keyValueItem).default([]),
    pathParams: z.array(keyValueItem).default([]),
    body: z.array(keyValueItem).default([]),

});


export const updateCommandSchema =
    createCommandSchema.partial();