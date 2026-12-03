"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavoritos } from "@/context/FavoritosContext";

const enlaces = [
  { href: "/", label: "Inicio" },
  { href: "/explorar", label: "Explorar" },
  { href: "/favoritos", label: "Menú Semanal" },
  { href: "/acerca-de", label: "Acerca de" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { favoritosIds } = useFavoritos();
  const appName =
    process.env.NEXT_PUBLIC_APP_NAME || "Explorador de Recetas";

  return (
    <header className="border-b border-stone-200 bg-white sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="font-bold text-lg text-emerald-700">
          🥗 {appName}
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4 text-sm font-medium">
          {enlaces.map((enlace) => {
            const activo = pathname === enlace.href;
            return (
              <Link
                key={enlace.href}
                href={enlace.href}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  activo
                    ? "bg-emerald-600 text-white"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {enlace.label}
                {enlace.href === "/favoritos" && favoritosIds.length > 0 && (
                  <span
                    className={`ml-1.5 px-1.5 py-0.5 text-xs rounded-full ${
                      activo
                        ? "bg-white text-emerald-700"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {favoritosIds.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}