export default function DetalleRecetaLoading() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header Skeleton */}
      <div className="border-b border-stone-200 bg-white h-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <div className="h-6 w-32 bg-stone-200 rounded animate-pulse" />
          <div className="h-4 w-28 bg-stone-200 rounded animate-pulse" />
        </div>
      </div>

      {/* Contenido Skeleton */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-10 shadow-sm space-y-6">
          {/* Etiquetas */}
          <div className="flex gap-3">
            <div className="h-6 w-20 bg-orange-100 rounded-full animate-pulse" />
            <div className="h-6 w-24 bg-stone-200 rounded-full animate-pulse" />
            <div className="h-6 w-28 bg-stone-200 rounded-full animate-pulse" />
          </div>

          {/* Título */}
          <div className="h-10 w-3/4 bg-stone-200 rounded-lg animate-pulse" />

          {/* Descripción */}
          <div className="space-y-2">
            <div className="h-4 w-full bg-stone-200 rounded animate-pulse" />
            <div className="h-4 w-5/6 bg-stone-200 rounded animate-pulse" />
          </div>

          <hr className="border-stone-200" />

          {/* Lista de ingredientes */}
          <div className="space-y-4">
            <div className="h-6 w-48 bg-stone-200 rounded animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-11 bg-stone-100 rounded-xl animate-pulse"
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
