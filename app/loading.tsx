export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 rounded-full border-4 border-stone-200 border-t-orange-600 animate-spin" />
        <p className="text-sm font-medium text-stone-600 animate-pulse">
          Preparando la cocina...
        </p>
      </div>
    </div>
  );
}
