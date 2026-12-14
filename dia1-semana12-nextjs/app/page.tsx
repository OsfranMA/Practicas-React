'use client';

import { registrarTareaAction } from "./tarea/tarea.action";

export default function Home() {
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
