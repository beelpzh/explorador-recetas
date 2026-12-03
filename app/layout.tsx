import type { Metadata } from "next";
import "./globals.css";
import { FavoritosProvider } from "../context/FavoritosContext";

export const metadata: Metadata = {
  title: "SazónDiario — Explorador de Recetas",
  description: "Explora recetas por tiempo de comida y guarda tus favoritas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <FavoritosProvider>{children}</FavoritosProvider>
      </body>
    </html>
  );
}
