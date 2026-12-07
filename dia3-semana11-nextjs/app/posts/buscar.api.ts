export interface Post {
  userId: number;
  title: string;
  body: string;
}

export async function buscarPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=8", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Error al buscar los posts: HTTP ${res.status}`);
  }

  return res.json();
}