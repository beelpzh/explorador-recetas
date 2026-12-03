"use client";

import { useState } from "react";
import Link from "next/link";
import recetasData from "../../data/recetas.json";
import { Receta, CategoriaReceta } from "../../types/receta";
import { useFavoritos } from "../../context/FavoritosContext";

export default function FavoritosPage() {
  const todasLasRecetas = recetasData as Receta[];
  const { favoritosIds, notas, toggleFavorito, guardarNota, cargando } = useFavoritos();

  const [filtroTiempo, setFiltroTiempo] = useState<CategoriaReceta | "Todas">("Todas");
  const [notaEditando, setNotaEditando] = useState<string | null>(null);
  const [textoBorrador, setTextoBorrador] = useState("");

  // Filtrar solo las recetas marcadas como favoritas
  const recetasGuardadas = todasLasRecetas.filter((receta) =>
    favoritosIds.includes(receta.id)
  );

  const recetasVisibles = recetasGuardadas.filter(
    (receta) => filtroTiempo === "Todas" || receta.categoria === filtroTiempo
  );

  const abrirEditorNota = (id: string) => {
    setNotaEditando(id);
    setTextoBorrador(notas[id] || "");
  };

  const confirmarNota = (id: string) => {
    guardarNota(id, textoBorrador.trim());
    setNotaEditando(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Navegación */}
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl text-orange-600 flex items-center gap-2">
            <span>🍳</span>
            <span>SazónDiario</span>
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/explorar" className="text-stone-600 hover:text-orange-600 transition-colors">
              Explorar
            </Link>
            <Link href="/favoritos" className="text-orange-600 font-semibold">
              Mis Favoritos ({favoritosIds.length})
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Encabezado y resumen */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-stone-900">Mi Recetario Guardado</h1>
            <p className="mt-1 text-stone-600">
              Administra tus recetas favoritas y agrega notas personalizadas de preparación.
            </p>
          </div>

          <Link
            href="/explorar"
            className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-500 transition-colors"
          >
            + Agregar más recetas
          </Link>
        </div>

        {/* Filtro rápido por tiempo dentro de favoritos */}
        {recetasGuardadas.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {(["Todas", "Desayuno", "Comida", "Cena", "Snack", "Postre"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFiltroTiempo(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  filtroTiempo === cat
                    ? "bg-orange-600 text-white"
                    : "bg-white border border-stone-200 text-stone-700 hover:bg-stone-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Estado de carga o lista vacía */}
        {cargando ? (
          <div className="py-20 text-center text-stone-500">Cargando tus recetas guardadas...</div>
        ) : recetasGuardadas.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 px-4">
            <div className="text-4xl mb-3">🔖</div>
            <h2 className="text-lg font-bold text-stone-900">Aún no tienes recetas favoritas</h2>
            <p className="mt-1 text-sm text-stone-600 max-w-md mx-auto">
              Explora el catálogo y guarda tus desayunos, comidas o cenas preferidas para tenerlas siempre a la mano.
            </p>
            <Link
              href="/explorar"
              className="mt-6 inline-block rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-500 transition-colors"
            >
              Ir al explorador
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recetasVisibles.map((receta) => (
              <article
                key={receta.id}
                className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-md bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 border border-orange-200/60">
                      {receta.categoria} • ⏱ {receta.tiempo} min
                    </span>

                    <button
                      onClick={() => toggleFavorito(receta.id)}
                      title="Quitar de favoritos"
                      className="text-xs font-medium text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-md transition-colors"
                    >
                      ♥ Quitar
                    </button>
                  </div>

                  <Link
                    href={`/explorar/${receta.id}`}
                    className="text-xl font-bold text-stone-900 hover:text-orange-600 transition-colors"
                  >
                    {receta.titulo}
                  </Link>

                  <p className="mt-2 text-sm text-stone-600">{receta.descripcion}</p>
                </div>

                {/* Sección interactiva de Notas Personales */}
                <div className="mt-6 pt-4 border-t border-stone-100">
                  {notaEditando === receta.id ? (
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-stone-600">
                        Tu nota personal:
                      </label>
                      <textarea
                        rows={2}
                        value={textoBorrador}
                        onChange={(e) => setTextoBorrador(e.target.value)}
                        placeholder="Ej. Usar leche deslactosada o añadir aguacate extra..."
                        className="w-full rounded-lg border border-stone-300 p-2 text-sm focus:border-orange-500 focus:outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setNotaEditando(null)}
                          className="px-3 py-1 text-xs font-medium text-stone-600 hover:text-stone-900"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={() => confirmarNota(receta.id)}
                          className="rounded-md bg-orange-600 px-3 py-1 text-xs font-semibold text-white hover:bg-orange-500"
                        >
                          Guardar nota
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-4 bg-amber-50/60 border border-amber-200/60 rounded-xl p-3">
                      <div className="text-xs text-stone-700">
                        <span className="font-semibold text-amber-900 block mb-0.5">
                          📝 Nota personal:
                        </span>
                        {notas[receta.id] ? (
                          <span>{notas[receta.id]}</span>
                        ) : (
                          <span className="italic text-stone-400">Sin notas todavía</span>
                        )}
                      </div>
                      <button
                        onClick={() => abrirEditorNota(receta.id)}
                        className="shrink-0 text-xs font-semibold text-orange-600 hover:underline"
                      >
                        {notas[receta.id] ? "Editar" : "+ Añadir"}
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
