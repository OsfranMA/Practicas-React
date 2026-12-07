import { Suspense } from 'react';
import FiltroUsuario from './FiltroUsuario';
import ListaPublicaciones from './ListaPublicaciones';

interface PageProps {
  searchParams: Promise<{ userId?: string }>;
}

export default function PublicacionesPage({ searchParams }: PageProps) {
  return (
    <div>
      <h1>Publicaciones</h1>

      <Suspense fallback={<p>Cargando filtro...</p>}>
        <FiltroUsuario />
      </Suspense>

      <Suspense fallback={<p>Cargando publicaciones...</p>}>
        <ListaPublicaciones searchParams={searchParams} />
      </Suspense>
    </div>
  );
}