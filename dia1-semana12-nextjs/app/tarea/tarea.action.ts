"use server";

export async function registrarTareaAction(formData: FormData) {
  const tarea = formData.get("tarea");
  if (typeof tarea !== "string" || tarea.trim() === "") {
    return { ok: false, error: "Escribe una tarea" };
  }
  console.log("Servidor recibió:", tarea);
  return  { ok: false, mensaje: "Tarea procesada en el servidor", };
}
