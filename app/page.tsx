import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-amber-50/30 text-stone-900">
      {/* Navegación Principal */}
      <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-orange-600">
            <span className="h-8 w-8 rounded-lg bg-orange-600 text-white flex items-center justify-center text-base">
              🍳
            </span>
            <span>SazónDiario</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <Link href="/explorar" className="hover:text-orange-600 transition-colors">
              Explorar Recetas
            </Link>
            <Link href="/explorar?tiempo=desayuno" className="hover:text-orange-600 transition-colors">
              Desayunos
            </Link>
            <Link href="/explorar?tiempo=comida" className="hover:text-orange-600 transition-colors">
              Comidas
            </Link>
            <Link href="/explorar?tiempo=cena" className="hover:text-orange-600 transition-colors">
              Cenas
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/explorar"
              className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-orange-500 transition-colors"
            >
              Ver Menú
            </Link>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1">
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700 mb-6">
            Planifica tus 3 tiempos sin estrés
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-stone-900 max-w-3xl mx-auto leading-tight">
            Encuentra qué cocinar para el{" "}
            <span className="text-orange-600">desayuno, comida o cena</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Explora nuestro catálogo de recetas filtradas por momento del día y tiempo de preparación. Ideas prácticas para tu menú diario.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/explorar"
              className="w-full sm:w-auto rounded-lg bg-orange-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-orange-500 transition-all"
            >
              Explorar Catálogo →
            </Link>
            <Link
              href="#tiempos"
              className="w-full sm:w-auto rounded-lg border border-stone-300 bg-white px-6 py-3.5 text-base font-semibold text-stone-700 hover:bg-stone-50 transition-all"
            >
              Ver por tiempos
            </Link>
          </div>
        </section>

        {/* Accesos rápidos por Tiempo de Comida */}
        <section id="tiempos" className="py-16 bg-white border-t border-stone-200 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
                Organizado por tiempos del día
              </h2>
              <p className="mt-2 text-stone-600">
                Selecciona el momento del día para ir directo a las opciones ideales.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/explorar" className="group p-6 rounded-2xl bg-amber-50/50 border border-amber-200/60 hover:border-orange-400 transition-all">
                <div className="text-3xl mb-3">🌅</div>
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-orange-600">Desayunos</h3>
                <p className="mt-1 text-sm text-stone-600">Opciones rápidas y energéticas para arrancar la mañana en menos de 20 minutos.</p>
              </Link>

              <Link href="/explorar" className="group p-6 rounded-2xl bg-orange-50/50 border border-orange-200/60 hover:border-orange-400 transition-all">
                <div className="text-3xl mb-3">☀️</div>
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-orange-600">Comidas</h3>
                <p className="mt-1 text-sm text-stone-600">Platos fuertes completos y balanceados para el mediodía.</p>
              </Link>

              <Link href="/explorar" className="group p-6 rounded-2xl bg-stone-100/70 border border-stone-200 hover:border-orange-400 transition-all">
                <div className="text-3xl mb-3">🌙</div>
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-orange-600">Cenas</h3>
                <p className="mt-1 text-sm text-stone-600">Recetas ligeras y reconfortantes para cerrar el día sin pesadez.</p>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-stone-50 py-8 px-4 text-center text-sm text-stone-500">
  © 2026 SazónDiario — Explorador de Recetas y Menús.
</footer>

    </div>
  );
}
