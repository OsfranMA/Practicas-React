'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function FiltroUsuario() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const usuarioActual = searchParams.get('userId') ?? '';

  function manejarCambio(nuevoUserId: string) {
    if (!nuevoUserId) {
      router.push('/publicaciones');
      return;
    }
    router.push(`/publicaciones?userId=${nuevoUserId}`);
  }

  return (
    <div>
      <label htmlFor="userId">Filtrar por userId: </label>
      <select
        id="userId"
        value={usuarioActual}
        onChange={(e) => manejarCambio(e.target.value)}
      >
        <option value="">Todos</option>
        <option value="1">Usuario 1</option>
        <option value="2">Usuario 2</option>
        <option value="3">Usuario 3</option>
      </select>
    </div>
  );
}