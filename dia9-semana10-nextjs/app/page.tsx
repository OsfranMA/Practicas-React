import { eliminarProducto } from "./action";
import { actualizarProducto } from "./action";

export default function HomePage() {
  return (
    <div>
      <h1>Producto #1 (Prueba PUT y DELETE)</h1>

      <form action={actualizarProducto}>
        <input type="hidden" name="id" value="1" />

        <div>
          <label htmlFor="title">Nuevo título:</label>
          <input type="text" name="title" id="title" required />
        </div>

        <br />

        <div>
          <label htmlFor="price">Nuevo precio:</label>
          <input type="number" name="price" id="price" required />
        </div>

        <br />

        <button type="submit">Actualizar (PUT)</button>
      </form>

      <hr />

      {/* 2. FORMULARIO PARA ELIMINAR (DELETE) */}
      <form action={eliminarProducto}>
        <input type="hidden" name="id" value="1" />
        <button type="submit">Eliminar (DELETE)</button>
      </form>
    </div>
  );
}