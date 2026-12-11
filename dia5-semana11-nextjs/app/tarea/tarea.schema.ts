import { z } from "zod";

const tareaApiSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(1),
  completed: z.boolean(),
});

type TareaApi = z.infer<typeof tareaApiSchema>;

const respuestaApi: unknown = {
  id: 101,
  title: "Revisar apuntes de TypeScript",
  completed: false,
};

const resultado = tareaApiSchema.safeParse(respuestaApi);

if (!resultado.success) {
  const detalles = JSON.stringify(resultado.error.flatten().fieldErrors);
  throw new Error(`Respuesta de API inválida: ${detalles}`);
}

const tareaSegura = resultado.data;