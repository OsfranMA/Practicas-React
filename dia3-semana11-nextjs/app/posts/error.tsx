"use client";

interface PostsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PostsError({ error, reset }: PostsErrorProps) {
  return (
    <section>
      <h2>Error inesperado</h2>
      <p>{error.message}</p>
      <button type="button" onClick={() => reset()}>
        Reiniciar
      </button>
    </section>
  );
}