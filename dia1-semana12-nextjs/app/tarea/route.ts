import { NextResponse } from "next/server";

const tarea = [
    {id: 1, tarea: 'realizar video de matematicas'},
    {id: 2, tarea: 'trabajar en el Proyecto 1'},
    {id: 3, tarea: 'Lectura del libro padre rico padre pobre'},
    {id: 4, tarea: 'avanzar en el plan del frondt-end con GEMINIS'},
]

export async function GET() {
    return NextResponse.json(tarea);
};

export async function POST(request: Request) {
    const body = await request.json();
    return NextResponse.json({ok: true, tarea: tarea}, {status: 201})
}