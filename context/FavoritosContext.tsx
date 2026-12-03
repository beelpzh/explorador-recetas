"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface FavoritosContextType {
  favoritosIds: string[];
  notas: Record<string, string>;
  toggleFavorito: (id: string) => void;
  esFavorito: (id: string) => boolean;
  guardarNota: (id: string, texto: string) => void;
  cargando: boolean;
}

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritosIds, setFavoritosIds] = useState<string[]>([]);
  const [notas, setNotas] = useState<Record<string, string>>({});
  const [cargando, setCargando] = useState(true);

  // 1. Cargar datos guardados al montar en el cliente
  useEffect(() => {
    try {
      const favGuardados = localStorage.getItem("sazon_favoritos");
      const notasGuardadas = localStorage.getItem("sazon_notas");

      if (favGuardados) setFavoritosIds(JSON.parse(favGuardados));
      if (notasGuardadas) setNotas(JSON.parse(notasGuardadas));
    } catch (error) {
      console.error("Error leyendo localStorage:", error);
    } finally {
      setCargando(false);
    }
  }, []);

  // 2. Sincronizar con localStorage y Route Handler interno (/api/favoritos)
  const sincronizar = async (nuevosIds: string[], nuevasNotas: Record<string, string>) => {
    localStorage.setItem("sazon_favoritos", JSON.stringify(nuevosIds));
    localStorage.setItem("sazon_notas", JSON.stringify(nuevasNotas));

    try {
      await fetch("/api/favoritos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ favoritos: nuevosIds, notas: nuevasNotas }),
      });
    } catch {
      // Si no hay red o endpoint activo, localStorage mantiene el estado intacto
    }
  };

  const toggleFavorito = (id: string) => {
    setFavoritosIds((prev) => {
      const existe = prev.includes(id);
      const actualizados = existe ? prev.filter((item) => item !== id) : [...prev, id];
      sincronizar(actualizados, notas);
      return actualizados;
    });
  };

  const esFavorito = (id: string) => favoritosIds.includes(id);

  const guardarNota = (id: string, texto: string) => {
    setNotas((prev) => {
      const actualizadas = { ...prev, [id]: texto };
      sincronizar(favoritosIds, actualizadas);
      return actualizadas;
    });
  };

  return (
    <FavoritosContext.Provider
      value={{ favoritosIds, notas, toggleFavorito, esFavorito, guardarNota, cargando }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  const context = useContext(FavoritosContext);
  if (!context) {
    throw new Error("useFavoritos debe usarse dentro de un FavoritosProvider");
  }
  return context;
}
