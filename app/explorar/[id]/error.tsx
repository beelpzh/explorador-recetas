"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function DetalleRecetaError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error cargando detalle de receta:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-stone-200 p-8 text-center shadow-sm">
        <div className="text-4xl mb-4">🍽️</div>
        <h2 className="text-xl font-bold text-stone-900">
          No pudimos cargar esta receta
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          Hubo un problema al obtener los datos del platillo. Intenta recargar o elige otra opción del catálogo.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-500 transition-colors"
          >
            Intentar de nuevo
          </button>
          <Link
            href="/explorar"
            className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
          >
            Volver al catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}
