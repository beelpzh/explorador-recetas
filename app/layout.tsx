import type { Metadata } from "next";
import "./globals.css";
import { FavoritosProvider } from "@/context/FavoritosContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Explorador de Recetas y Menú Semanal",
  description: "Explora recetas rápidas y organiza tu menú semanal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-stone-50 text-stone-900 min-h-screen flex flex-col antialiased">
        <FavoritosProvider>
          <Navbar />
          <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
            {children}
          </main>
        </FavoritosProvider>
      </body>
    </html>
  );
}