"use client";

import { crearPost } from "../actions";

export function FormularioPosts() {
  return (
    <form action={crearPost}>
      <input
        type="text"
        name="title"
        placeholder="Título del post"
        required
      />
      <input
        type="text"
        name="body"
        placeholder="Contenido del post"
        required
      />
      <button type="submit">Añadir</button>
    </form>
  );
}