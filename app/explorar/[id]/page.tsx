import Link from "next/link";
import { notFound } from "next/navigation";
import recetasData from "../../../data/recetas.json";
import { Receta } from "../../../types/receta";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DetalleRecetaPage({ params }: Props) {
  const { id } = await params;
  const todas = recetasData as Receta[];
  const receta = todas.find((item) => item.id === id);

  if (!receta) {
    notFound();
  }

  const relacionadas = todas
    .filter((item) => item.categoria === receta.categoria && item.id !== receta.id)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl text-orange-600 flex items-center gap-2">
            <span>🍳</span>
            <span>SazónDiario</span>
          </Link>
          <Link
            href="/explorar"
            className="text-sm font-medium text-stone-600 hover:text-orange-600 transition-colors"
          >
            ← Volver al catálogo
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <article className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 border border-orange-200">
              {receta.categoria}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-stone-600 bg-stone-100 px-3 py-1 rounded-full">
              ⏱ {receta.tiempo} minutos
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-stone-600 bg-stone-100 px-3 py-1 rounded-full">
              🥗 {receta.ingredientes.length} ingredientes
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            {receta.titulo}
          </h1>

          <p className="mt-4 text-lg text-stone-600 leading-relaxed">
            {receta.descripcion}
          </p>

          <hr className="my-8 border-stone-200" />

          <div>
            <h2 className="text-xl font-bold text-stone-900 mb-4">
              Ingredientes necesarios
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {receta.ingredientes.map((ingrediente, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-stone-50 border border-stone-200/70 text-stone-800 text-sm font-medium"
                >
                  <span className="h-2 w-2 rounded-full bg-orange-500 shrink-0" />
                  <span>{ingrediente}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {relacionadas.length > 0 && (
          <section className="mt-12">
            <h3 className="text-lg font-bold text-stone-900 mb-4">
              Más opciones para {receta.categoria}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relacionadas.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/explorar/${rel.id}`}
                  className="block p-5 bg-white rounded-xl border border-stone-200 hover:border-orange-400 transition-colors"
                >
                  <div className="flex justify-between items-center text-xs text-stone-500 mb-1">
                    <span className="font-semibold text-orange-600">{rel.categoria}</span>
                    <span>⏱ {rel.tiempo} min</span>
                  </div>
                  <h4 className="font-bold text-stone-900">{rel.titulo}</h4>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
