"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface FavoritosContextType {
  idsFavoritos: string[];
  toggleFavorito: (id: string) => void;
  esFavorito: (id: string) => boolean;
  limpiarFavoritos: () => void;
}

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

const STORAGE_KEY = "explorador-recetas-favoritos";

export function FavoritosProvider({ children }: { children: React.ReactNode }) {
  const [idsFavoritos, setIdsFavoritos] = useState<string[]>([]);
  const [hidratado, setHidratado] = useState(false);

  // Cargar favoritos desde localStorage al montar en el cliente
  useEffect(() => {
    try {
      const guardados = localStorage.getItem(STORAGE_KEY);
      if (guardados) {
        setIdsFavoritos(JSON.parse(guardados));
      }
    } catch {
      // Ignorar errores de lectura de almacenamiento
    }
    setHidratado(true);
  }, []);

  // Guardar cambios en localStorage
  useEffect(() => {
    if (!hidratado) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(idsFavoritos));
    } catch {
      // Ignorar errores de escritura
    }
  }, [idsFavoritos, hidratado]);

  const toggleFavorito = (id: string) => {
    setIdsFavoritos((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const esFavorito = (id: string) => idsFavoritos.includes(id);

  const limpiarFavoritos = () => setIdsFavoritos([]);

  return (
    <FavoritosContext.Provider
      value={{ idsFavoritos, toggleFavorito, esFavorito, limpiarFavoritos }}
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