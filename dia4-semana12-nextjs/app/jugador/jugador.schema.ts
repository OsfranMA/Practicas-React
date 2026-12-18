import { z } from "zod";

export const fichaJugadorSchema = z.object({
    nombre: z.string().min(2, 'se debe introducir minimo 2 letras'),
    dorsal: z.number().positive(),
    posicion: z.enum(['portero', 'defensa', 'lateral', 'mediocampista', 'extremo', 'delantero']),
    goles: z.number(),
});

export type Jugador = z.infer<typeof fichaJugadorSchema>;

const pruebaJugador = {
    nombre: 'Osfran',
    dorsal: 77,
    posicion: 'mediocampista',
    goles: 0
};

const resultado = fichaJugadorSchema.safeParse(pruebaJugador);

if (!resultado.success) {
    console.log('Error de validación:', resultado.error.issues);
} else {
    console.log('Jugador validado:', resultado.data)
}