"use client";

import { useState, useEffect } from "react";
import { Receta, CategoriaReceta, FiltrosReceta } from "../../types/receta";

interface Props {
  recetasIniciales: Receta[];
}

export default function ExploradorCliente({ recetasIniciales }: Props) {
  const [filtros, setFiltros] = useState<FiltrosReceta>({
    busqueda: "",
    categoria: "Todas",
    tiempoMaximo: 60,
  });

  const [recetasFiltradas, setRecetasFiltradas] = useState<Receta[]>(recetasIniciales);

  useEffect(() => {
    const texto = filtros.busqueda.toLowerCase().trim();

    const resultado = recetasIniciales.filter((receta) => {
      const coincideTexto =
        texto === "" ||
        receta.titulo.toLowerCase().includes(texto) ||
        receta.descripcion.toLowerCase().includes(texto) ||
        receta.ingredientes.some((ing) => ing.toLowerCase().includes(texto));

      const coincideCategoria =
        filtros.categoria === "Todas" || receta.categoria === filtros.categoria;

      const coincideTiempo =
        filtros.tiempoMaximo === null || receta.tiempo <= filtros.tiempoMaximo;

      return coincideTexto && coincideCategoria && coincideTiempo;
    });

    setRecetasFiltradas(resultado);
  }, [filtros, recetasIniciales]);

  const categorias: { valor: CategoriaReceta | "Todas"; etiqueta: string }[] = [
    { valor: "Todas", etiqueta: "Todas" },
    { valor: "Desayuno", etiqueta: "🌅 Desayuno" },
    { valor: "Comida", etiqueta: "☀️ Comida" },
    { valor: "Cena", etiqueta: "🌙 Cena" },
    { valor: "Snack", etiqueta: "🍎 Snack" },
    { valor: "Postre", etiqueta: "🍫 Postre" },
  ];

  return (
    <div>
      {/* Panel de Controles / Filtros */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-stone-200 shadow-sm mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Buscador por título, descripción o ingrediente */}
          <div className="md:col-span-2">
            <label htmlFor="buscar" className="block text-xs font-semibold uppercase text-stone-500 mb-1">
              Buscar receta o ingrediente
            </label>
            <input
              id="buscar"
              type="text"
              placeholder="Ej. pollo, aguacate, avena..."
              value={filtros.busqueda}
              onChange={(e) => setFiltros({ ...filtros, busqueda: e.target.value })}
              className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </div>

          {/* Filtro de tiempo máximo */}
          <div>
            <div className="flex justify-between text-xs font-semibold uppercase text-stone-500 mb-1">
              <label htmlFor="tiempo-prep">Tiempo máximo</label>
              <span className="text-orange-600">{filtros.tiempoMaximo ?? 60} min</span>
            </div>
            <input
              id="tiempo-prep"
              type="range"
              min={5}
              max={60}
              step={5}
              value={filtros.tiempoMaximo ?? 60}
              onChange={(e) =>
                setFiltros({ ...filtros, tiempoMaximo: Number(e.target.value) })
              }
              className="w-full accent-orange-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Pestañas de Categorías */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
          {categorias.map((cat) => (
            <button
              key={cat.valor}
              onClick={() => setFiltros({ ...filtros, categoria: cat.valor })}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filtros.categoria === cat.valor
                  ? "bg-orange-600 text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              {cat.etiqueta}
            </button>
          ))}
        </div>
      </div>

      {/* Contador de resultados */}
      <p className="text-sm text-stone-500 mb-4">
        Mostrando <span className="font-semibold text-stone-900">{recetasFiltradas.length}</span> recetas
      </p>

      {/* Grid de Recetas */}
      {recetasFiltradas.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
          <p className="text-stone-600 font-medium">No se encontraron recetas con esos filtros.</p>
          <button
            onClick={() =>
              setFiltros({ busqueda: "", categoria: "Todas", tiempoMaximo: 60 })
            }
            className="mt-3 text-sm font-semibold text-orange-600 hover:underline"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recetasFiltradas.map((receta) => (
            <article
              key={receta.id}
              className="flex flex-col justify-between bg-white rounded-2xl border border-stone-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-block rounded-md bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 border border-orange-200/60">
                    {receta.categoria}
                  </span>
                  <span className="text-xs font-medium text-stone-500">
                    ⏱ {receta.tiempo} min
                  </span>
                </div>

                <h2 className="text-lg font-bold text-stone-900 leading-snug">
                  {receta.titulo}
                </h2>
                <p className="mt-2 text-sm text-stone-600 line-clamp-2">
                  {receta.descripcion}
                </p>
              </div>

              {/* Lista rápida de ingredientes */}
              <div className="mt-5 pt-4 border-t border-stone-100">
                <p className="text-xs font-semibold text-stone-500 mb-2">Ingredientes:</p>
                <div className="flex flex-wrap gap-1.5">
                  {receta.ingredientes.map((ing, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
