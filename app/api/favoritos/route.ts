import { NextResponse } from "next/server";

// Almacenamiento en memoria del servidor para demostración / desarrollo
let estadoServidor = {
  favoritos: [] as string[],
  notas: {} as Record<string, string>,
};

export async function GET() {
  return NextResponse.json(estadoServidor);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (Array.isArray(body.favoritos)) {
    estadoServidor.favoritos = body.favoritos;
  }
  if (body.notas && typeof body.notas === "object") {
    estadoServidor.notas = body.notas;
  }

  return NextResponse.json({
    ok: true,
    mensaje: "Preferencias guardadas correctamente",
    data: estadoServidor,
  });
}
