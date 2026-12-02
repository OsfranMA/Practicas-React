'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export interface manejoError {
  error: string | null;
}

export default async function CrearProducto(
  prevState: manejoError,
  formData: FormData
): Promise<manejoError> {
  const title = String(formData.get('title') ?? '').trim();
  const priceRaw = String(formData.get('price') ?? '').trim();
  const price = Number(priceRaw);

  if (!title || !priceRaw || Number.isNaN(price) || price <= 0) {
    return { error: 'Por favor ingresa un título y un precio válido mayor a 0.' };
  }

  const res = await fetch('https://dummyjson.com/products/add', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title,
      price,
      category: 'electronics',
    }),
  });

  if (!res.ok) {
    return { error: 'Error al tratar de guardar el producto.' };
  }

  revalidatePath('/productos');
  redirect('/productos');
}