import { z } from "zod";

export const ejericioSchema = z.object({
    nombre: z.string().min(2, 'No cumples con el minimo de requerimientos'),
    series: z.number().int().positive(),
    grupo: z.enum(["pecho", "espalda", "pierna", "core"]),
})

export const rutinaEjercicioSchema = z.array(ejericioSchema);

export type Ejercicio = z.infer<typeof ejericioSchema>;

export type RutinaEjercicio = z.infer<typeof rutinaEjercicioSchema>;