"use client";

import { useFavoritos } from "../context/FavoritosContext";

export default function BotonFavorito({ recetaId }: { recetaId: string }) {
  const { esFavorito, toggleFavorito } = useFavoritos();
  const guardado = esFavorito(recetaId);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault(); // Evita activar el <Link> si está dentro de una tarjeta
        toggleFavorito(recetaId);
      }}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
        guardado
          ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
          : "bg-white text-stone-600 border-stone-200 hover:border-orange-400 hover:text-orange-600"
      }`}
    >
      <span>{guardado ? "♥ Guardada" : "♡ Guardar"}</span>
    </button>
  );
}
