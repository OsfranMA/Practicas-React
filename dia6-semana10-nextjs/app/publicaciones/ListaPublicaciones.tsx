import Link from 'next/link';

interface Publicacion {
  id: number;
  userId: number;
  title: string;
}

interface ListaPublicacionesProps {
  searchParams: Promise<{ userId?: string }>;
}

export default async function ListaPublicaciones({
  searchParams,
}: ListaPublicacionesProps) {
  const { userId } = await searchParams;

  const url = userId
    ? `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    : 'https://jsonplaceholder.typicode.com/posts';

  const res = await fetch(url, { cache: 'force-cache' });
  if (!res.ok) throw new Error('Error al cargar publicaciones');

  const publicaciones: Publicacion[] = await res.json();

  return (
    <ul>
      {publicaciones.slice(0, 8).map((post) => (
        <li key={post.id}>
          <Link href={`/publicaciones/${post.id}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
}