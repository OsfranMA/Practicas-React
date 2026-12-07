"use server";

import { revalidatePath } from "next/cache";

export async function crearPost(formData: FormData): Promise<void> {
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!title || !body) {
    throw new Error("Todos los campos son requeridos");
  }

  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      body,
      userId: 1,
    }),
  });

  if (!res.ok) {
    throw new Error(`Error al crear el post: HTTP ${res.status}`);
  }

  revalidatePath("/posts");
}