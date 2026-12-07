import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PublicacionDetalle {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface DetallePublicacionProps {
  params: Promise<{ id: string }>;
}

export default async function DetallePublicacion({
  params,
}: DetallePublicacionProps) {
  const { id } = await params;

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: 'force-cache',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Error al obtener la publicación');
  }

  const post: PublicacionDetalle = await res.json();

  return (
    <div>
      <Link href="/publicaciones">← Volver a publicaciones</Link>
      <h1>{post.title}</h1>
      <p>Usuario ID: {post.userId}</p>
      <p>{post.body}</p>
    </div>
  );
}