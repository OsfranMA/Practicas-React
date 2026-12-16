export function leerDesdeStorage(clave: string) {
  try {
    const crudo = localStorage.getItem(clave);
    if (crudo === null) {                   
      return { ok: true, datos: [] };
    }
    const datos = JSON.parse(crudo);
    return { ok: true, datos };
  } catch (error) {
    return { ok: false, error: "Error al leer los datos guardados." };
  }
}