import { Suspense } from 'react';
import DetallePublicacion from './DetallePublicacion';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function DetallePublicacionPage({ params }: PageProps) {
  return (
    <Suspense fallback={<p>Cargando publicación...</p>}>
      <DetallePublicacion params={params} />
    </Suspense>
  );
}