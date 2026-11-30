import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default function ComentarioPage() {
    async function envioComentario(FormData: FormData) {
        'use server';

        const name = String(FormData.get('name') ?? '').trim();
        const body = String(FormData.get('body') ?? '').trim();

        if (!name || !body) return;

        const res = await fetch(`https://jsonplaceholder.typicode.com/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                body,
                postId: 1,
            }),
        });

        if (!res.ok) throw new Error(`Error al tratar de enviar datos`);

        revalidatePath('/comentarios');
        redirect('/comentarios');
    }
    return (
        <div>
            <h1>Nuevo Comentario</h1>
            <br />
            <form action={envioComentario}>
                <div>
                    <label htmlFor="name">Nombre:</label>
                    <input
                     type="text"
                     name="name"
                     id="name"
                     required 
                    />
                </div>
                <br />
                <div>
                    <label htmlFor="body">Comentario:</label>
                    <input
                     type="text"
                     name="body"
                     id="body"
                     required 
                    />
                </div>
                <button type="submit">Enviar</button>
            </form>
        </div>
    )
}