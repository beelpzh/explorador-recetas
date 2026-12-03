import Link from "next/link";
import { Receta } from "../../types/receta";
import ExploradorCliente from "./ExploradorCliente";

async function obtenerRecetas(): Promise<Receta[]> {
  // Aquí puedes conectar tu API, Route Handler (/api/recetas) o Supabase.
  // Por ahora devolvemos datos que cumplen exactamente con tu interfaz Receta:
  return [
    {
      id: "1",
      titulo: "Tostadas de Aguacate y Huevo Pochado",
      tiempo: 15,
      categoria: "Desayuno",
      ingredientes: ["Pan integral", "Aguacate", "Huevo", "Limón", "Semillas de sésamo"],
      descripcion: "Pan integral tostado con aguacate machacado, limón, semillas de sésamo y huevo.",
    },
    {
      id: "2",
      titulo: "Avena Nocturna con Frutos Rojos",
      tiempo: 5,
      categoria: "Desayuno",
      ingredientes: ["Avena", "Leche de almendras", "Chía", "Miel", "Arándanos"],
      descripcion: "Hojuelas de avena hidratadas con leche de almendras, chía, miel y arándanos.",
    },
    {
      id: "3",
      titulo: "Pechuga de Pollo al Limón con Quinoa",
      tiempo: 35,
      categoria: "Comida",
      ingredientes: ["Pechuga de pollo", "Limón", "Quinoa", "Brócoli", "Aceite de oliva"],
      descripcion: "Filete a la plancha marinado en hierbas acompañado de quinoa y vegetales salteados.",
    },
    {
      id: "4",
      titulo: "Salmón al Horno con Espárragos",
      tiempo: 30,
      categoria: "Comida",
      ingredientes: ["Salmón", "Espárragos", "Ajo", "Aceite de oliva", "Pimienta"],
      descripcion: "Lomo de salmón horneado con aceite de oliva, ajo y espárragos trigueros.",
    },
    {
      id: "5",
      titulo: "Crema de Calabaza y Jengibre",
      tiempo: 25,
      categoria: "Cena",
      ingredientes: ["Calabaza", "Jengibre", "Cebolla", "Caldo de verduras", "Semillas de calabaza"],
      descripcion: "Sopa suave y caliente ideal para la noche, terminada con un toque de semillas.",
    },
    {
      id: "6",
      titulo: "Manzana con Crema de Cacahuate",
      tiempo: 5,
      categoria: "Snack",
      ingredientes: ["Manzana", "Crema de cacahuate", "Canela"],
      descripcion: "Rodajas de manzana crujiente untadas con crema de cacahuate natural y canela.",
    },
    {
      id: "7",
      titulo: "Mousse Rápido de Cacao y Aguacate",
      tiempo: 10,
      categoria: "Postre",
      ingredientes: ["Aguacate maduro", "Cacao en polvo", "Miel", "Vainilla"],
      descripcion: "Postre cremoso y saludable listo en pocos minutos sin necesidad de horno.",
    },
  ];
}

export default async function ExplorarPage() {
  const recetasIniciales = await obtenerRecetas();

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl text-orange-600 flex items-center gap-2">
            <span>🍳</span>
            <span>SazónDiario</span>
          </Link>
          <Link href="/" className="text-sm font-medium text-stone-600 hover:text-stone-900">
            ← Volver al inicio
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-stone-900">Catálogo de Recetas</h1>
          <p className="mt-2 text-stone-600">
            Filtra por categoría, tiempo de preparación o busca por ingrediente.
          </p>
        </div>

        <ExploradorCliente recetasIniciales={recetasIniciales} />
      </main>
    </div>
  );
}
