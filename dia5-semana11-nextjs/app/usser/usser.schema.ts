import { z } from "zod";

const usserSchema = z.object({
    id: z.number().int().positive(),
    username: z.string().trim().min(1),
    active: z.boolean(),
})

type UsserApi = z.infer<typeof usserSchema>;

const detallesApiUsser: unknown = {
  "id": 7,
  "username": "osfran_dev",
  "active": true
}

const respuesta = usserSchema.safeParse(detallesApiUsser);

if (!respuesta.success) {
    const detalles = JSON.stringify(respuesta.error.flatten().fieldErrors);
    throw new Error(`El error interno de la API es: ${detalles}`);
} 

const usserSeguro = respuesta.data;