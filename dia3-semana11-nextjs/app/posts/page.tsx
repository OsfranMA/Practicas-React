import { Suspense } from "react";
import { buscarPosts } from "./buscar.api";
import { FormularioPosts } from "./components/FormularioPosts";

async function ListaPosts() {
  const posts = await buscarPosts();

  return (
    <div>
      {posts.map((post, index) => (
        <article key={`${post.userId}-${index}`}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      ))}
    </div>
  );
}

export default function PostsPage() {
  return (
    <main>
      <h1>Posts</h1>
      <FormularioPosts />
      <Suspense fallback={<p>Cargando posts...</p>}>
        <ListaPosts />
      </Suspense>
    </main>
  );
}