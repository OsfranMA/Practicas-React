
export function agregarGastoSeguro(
  clave: string,
  nuevoGasto: { id: number; concepto: string; monto: number }
) {
  try {
    const crudo = localStorage.getItem(clave);
    const listaActual = crudo === null ? [] : JSON.parse(crudo);

    const listaValida = Array.isArray(listaActual) ? listaActual : [];
    const listaActualizada = [...listaValida, nuevoGasto];

    localStorage.setItem(clave, JSON.stringify(listaActualizada));
    return { ok: true, datos: listaActualizada };
  } catch (error) {
    return { ok: false, error: "Error al leer o guardar el historial." };
  }
}

function datosGuardados(clave: string, dato: string) {
    try {
        localStorage.setItem(clave, dato);
    } catch (error) {
        return {ok: false, error: "No se pudo guardar en el navegador."}
    }
}

function e(conceptoGasto: string, gasto: number) {
    const gastoInput = {
        titulo: conceptoGasto,
        gasto: gasto
    }

    const textolisto = JSON.stringify(gastoInput);
    const guardarNav = datosGuardados('gasto', textolisto);

    return 'Gastos guardados exitosamente'
}