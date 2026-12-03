import { NextRequest, NextResponse } from "next/server";
// Ajusta la ruta/nombre si tu archivo en data/ o types/ se llama distinto:
import recetasData from "@/data/recetas.json";
import type { Receta } from "@/types/receta";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const q = searchParams.get("q")?.trim().toLowerCase() ?? "";
    const categoria = searchParams.get("categoria")?.trim().toLowerCase() ?? "";

    const dataSource = process.env.NEXT_PUBLIC_DATA_SOURCE ?? "local-json";
    const externalUrl = process.env.EXTERNAL_API_URL;
    const apiKey = process.env.API_SECRET_KEY;

    let recetas: Receta[] = [];

    if (dataSource === "external-api" && externalUrl) {
      const url = new URL(externalUrl);
      if (q) url.searchParams.set("q", q);
      if (categoria) url.searchParams.set("categoria", categoria);

      const res = await fetch(url.toString(), {
        headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`Error de API externa: ${res.status}`);
      }

      const data = await res.json();
      recetas = Array.isArray(data) ? data : data.recetas ?? [];
    } else {
      // Modo por defecto: local-json desde data/
      recetas = recetasData as Receta[];
    }

    // Filtrado por texto y categoría
    const filtradas = recetas.filter((receta) => {
      const textoReceta = JSON.stringify(receta).toLowerCase();
      const categoriaValor = (receta as { categoria?: unknown }).categoria;
    const coincideTexto = !q || textoReceta.includes(q);
    const coincideCategoria =
      !categoria ||
      categoria === "todas" ||
      String(categoriaValor ?? "").toLowerCase() === categoria;

    return coincideTexto && coincideCategoria;
    });

    return NextResponse.json({
      source: dataSource,
      total: filtradas.length,
      recetas: filtradas,
    });
  } catch (error) {
    console.error("Error en GET /api/recetas:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar las recetas" },
      { status: 500 }
    );
  }
}