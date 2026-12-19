import { rutinaEjercicioSchema, type RutinaEjercicio } from "./calistenia.schema"

export function LeerRutina(): RutinaEjercicio | null {
    const dtsRutina = localStorage.getItem('rutina_v1');
    if (!dtsRutina) return null;

    try {
        const parceDtsRutina = JSON.parse(dtsRutina);
        const resultado = rutinaEjercicioSchema.safeParse(parceDtsRutina);
        return resultado.success ? resultado.data : null;
    } catch (error) {
        return null
    }
}