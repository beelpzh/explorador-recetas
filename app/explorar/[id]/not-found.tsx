import Link from "next/link";

export default function RecetaNoEncontrada() {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-stone-200 p-8 text-center shadow-sm">
        <div className="text-4xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-stone-900">
          Receta no encontrada
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          La receta que buscas no existe o fue removida de nuestro menú.
        </p>
        <Link
          href="/explorar"
          className="mt-6 inline-block rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-500 transition-colors"
        >
          Explorar otras recetas
        </Link>
      </div>
    </div>
  );
}
