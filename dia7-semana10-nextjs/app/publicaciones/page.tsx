import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export default function NuevaPublicacionPage() {
  async function crearPublicacion(formData: FormData) {
    'use server';

    const title = String(formData.get('title') ?? '').trim();
    const body = String(formData.get('body') ?? '').trim();

    if (!title || !body) {
      return;
    }

    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title,
        body,
        userId: 1,
      }),
    });

    if (!res.ok) {
      throw new Error('Error al crear la publicación');
    }

    revalidatePath('/publicaciones');
    redirect('/publicaciones');
  }

  return (
    <div>
      <h1>Nueva publicación</h1>
      <form action={crearPublicacion}>
        <div>
          <label htmlFor="title">Título</label>
          <input id="title" name="title" type="text" required />
        </div>

        <div>
          <label htmlFor="body">Contenido</label>
          <textarea id="body" name="body" required />
        </div>

        <button type="submit">Publicar</button>
      </form>
    </div>
  );
}