import { crearProducto, actualizarProducto, eliminarProducto } from './actions';

interface Producto {
  id: number;
  title: string;
  price: number;
}

export default async function HomePage() {
  const res = await fetch('https://dummyjson.com/products?limit=5', {
    cache: 'no-store',
  });
  const data = await res.json();
  const productos: Producto[] = data.products ?? [];

  return (
    <main style={{ maxWidth: '720px', margin: '32px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
      <h1>CRUD de Productos (GET, POST, PUT, DELETE)</h1>

      {/* POST: Formulario para crear */}
      <section style={{ border: '1px solid #d1d5db', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
        <h2 style={{ marginTop: 0 }}>Nuevo Producto (POST)</h2>
        <form action={crearProducto} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            name="title"
            placeholder="Título"
            required
            style={{ padding: '8px', border: '1px solid #9ca3af', borderRadius: '6px' }}
          />
          <input
            type="number"
            name="price"
            placeholder="Precio"
            required
            style={{ padding: '8px', border: '1px solid #9ca3af', borderRadius: '6px', width: '110px' }}
          />
          <button
            type="submit"
            style={{ padding: '8px 14px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Crear
          </button>
        </form>
      </section>

      {/* GET + PUT + DELETE: Lista con acciones en cada tarjeta */}
      <section style={{ display: 'grid', gap: '14px' }}>
        {productos.map((producto) => (
          <div
            key={producto.id}
            style={{ border: '1px solid #d1d5db', borderRadius: '8px', padding: '16px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <strong>#{producto.id} — {producto.title}</strong>
              <span>${producto.price}</span>
            </div>

            {/* PUT: Editar este producto */}
            <form action={actualizarProducto} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <input type="hidden" name="id" value={producto.id} />
              <input
                type="text"
                name="title"
                defaultValue={producto.title}
                required
                style={{ padding: '6px 8px', border: '1px solid #9ca3af', borderRadius: '6px' }}
              />
              <input
                type="number"
                name="price"
                defaultValue={producto.price}
                required
                style={{ padding: '6px 8px', border: '1px solid #9ca3af', borderRadius: '6px', width: '100px' }}
              />
              <button
                type="submit"
                style={{ padding: '6px 12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Actualizar
              </button>
            </form>

            {/* DELETE: Eliminar este producto */}
            <form action={eliminarProducto}>
              <input type="hidden" name="id" value={producto.id} />
              <button
                type="submit"
                style={{ padding: '6px 12px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Eliminar
              </button>
            </form>
          </div>
        ))}
      </section>
    </main>
  );
}