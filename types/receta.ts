export type CategoriaReceta = "Desayuno" | "Comida" | "Cena" | "Snack" | "Postre";

export interface Receta {
  id: string;
  titulo: string;
  tiempo: number; // minutos
  categoria: CategoriaReceta;
  ingredientes: string[];
  descripcion: string;
}

export interface FiltrosReceta {
  busqueda: string;
  categoria: CategoriaReceta | "Todas";
  tiempoMaximo: number | null;
}