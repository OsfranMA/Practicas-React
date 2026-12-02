'use client'

import { useActionState } from "react";
import CrearProducto from "./actions";
import { manejoError } from "./actions";

const estadoInicial: manejoError = {
    error: null,
}

export default function FormularioProducto() {
    const [state, formAction, isPending] = useActionState(
        CrearProducto,
        estadoInicial,
    );

    return (
        <div>
            <form action={formAction}>
      {state.error && (
        <p style={{ color: 'red' }}>{state.error}</p>
      )}

      <div>
        <label htmlFor="title">Titulo:</label>
        <input type="text" name="title" id="title" disabled={isPending} />
      </div>

      <br />

      <div>
        <label htmlFor="price">Precio:</label>
        <input type="text" name="price" id="price" disabled={isPending} />
      </div>

      <br />

      <button type="submit" disabled={isPending}>
        {isPending ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
        </div>
    )
}