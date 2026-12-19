import { rutinaEjercicioSchema, type RutinaEjercicio } from "./calistenia.schema"

export function GuardarRutina(dato: unknown): boolean {
    const validarRutina = rutinaEjercicioSchema.safeParse(dato);

    if (!validarRutina.success) {
        console.log('error al intentar guardar rutina:', validarRutina.error.issues);
        return false;
    }

    localStorage.setItem('rutina_v1', JSON.stringify(validarRutina.data));
    return true;
};