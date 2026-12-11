import { z } from "zod";

const productoApiSchema = z.object({
    id: z.number().int().positive(),
    nombre: z.string().trim().min(2),
    precio: z.number().positive(),
    enStock: z.boolean(),
})

const productoListaSchema = z.array(productoApiSchema).min(1);

type ProductoApi = z.infer<typeof productoApiSchema>;
type ProductoLista = z.infer<typeof productoListaSchema>;

const productosApi: unknown = [
  {
    "id": 10,
    "nombre": "Teclado Mecánico",
    "precio": 75.5,
    "enStock": true
  },
  {
    "id": 20,
    "nombre": "Mouse Inalámbrico",
    "precio": 32,
    "enStock": false
  }
]

const resultados = productoListaSchema.safeParse(productosApi);

if (!resultados.success) {
    const detalles = JSON.stringify(resultados.error.flatten().fieldErrors);
    throw new Error(`Error en los detalles de la API: ${detalles}`);
}

const productosSeguros: ProductoLista = resultados.data;