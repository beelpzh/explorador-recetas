"use client";

import { Receta } from "@/types/receta";
import { useFavoritos } from "@/context/FavoritosContext";

interface RecetaCardProps {
  receta: Receta;
}

export default function RecetaCard({ receta }: RecetaCardProps) {
  const { esFavorito, toggleFavorito } = useFavoritos();
  const guardada = esFavorito(receta.id);

  return (
    <article className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            {receta.categoria}
          </span>
          <span className="text-xs text-stone-500 font-medium">
            ⏱ {receta.tiempo} min
          </span>
        </div>

        <h3 className="text-lg font-bold text-stone-900 mb-1.5">
          {receta.titulo}
        </h3>
        <p className="text-sm text-stone-600 mb-4">{receta.descripcion}</p>

        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-400 mb-1.5">
            Ingredientes
          </p>
          <div className="flex flex-wrap gap-1.5">
            {receta.ingredientes.map((ing) => (
              <span
                key={ing}
                className="text-xs bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md"
              >
                {ing}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => toggleFavorito(receta.id)}
        className={`w-full py-2 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
          guardada
            ? "bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
            : "bg-emerald-600 text-white hover:bg-emerald-700"
        }`}
      >
        {guardada ? "★ En mi menú semanal" : "☆ Agregar al menú"}
      </button>
    </article>
  );
}