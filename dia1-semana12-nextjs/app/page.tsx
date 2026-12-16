'use client';

import { useState } from "react";
import { registrarTareaAction } from "./tarea/tarea.action";

export default function Home() {
  const [mensaje, setMensaje] = useState('');

  async function handleSubmit(formData: FormData) {
  const res = await registrarTareaAction(formData);
  if (res?.error) {
    setMensaje(res.error);
  } else if (res?.mensaje) {
    setMensaje(res.mensaje);
  }
  }
  return (
    <div>
      <form action={registrarTareaAction}>
        <input type="text"
               name="tarea" 
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
