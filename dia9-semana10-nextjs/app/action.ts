'use server';

import { revalidatePath } from 'next/cache';

// ACTUALIZAR (PUT)
export async function actualizarProducto(formData: FormData) {
  const id = String(formData.get('id') ?? '').trim();
  const title = String(formData.get('title') ?? '').trim();
  const price = Number(formData.get('price'));

  if (!id || !title || Number.isNaN(price) || price <= 0) return;

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, price }),
  });

  if (!res.ok) throw new Error('Error al actualizar');

  console.log('Producto actualizado:', await res.json());
  revalidatePath('/');
}

// ELIMINAR (DELETE)
export async function eliminarProducto(formData: FormData) {
  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    method: 'DELETE',
  });

  if (!res.ok) throw new Error('Error al eliminar');

  console.log('Producto eliminado:', await res.json());
  revalidatePath('/');
}