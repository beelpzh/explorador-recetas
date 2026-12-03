# 🍳 SazónDiario — Explorador de Recetas y Menús

Aplicación web desarrollada con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS** que permite explorar recetas organizadas por tiempos del día (*Desayuno, Comida, Cena, Snack y Postre*), filtrarlas por tiempo de preparación o ingredientes, consultar su detalle y guardar recetas favoritas con notas personalizadas.

## 🚀 Despliegue en Producción
- **URL Pública:** [Pendiente: pega aquí tu enlace de Vercel tras desplegar]

## 🗂️ Rutas Principales
- `/` — Landing page con presentación y accesos rápidos por tiempo de comida.
- `/explorar` — Catálogo interactivo con búsqueda por texto/ingrediente, filtro por categoría y control deslizante de tiempo máximo.
- `/explorar/[id]` — Vista dinámica con el detalle completo de cada receta, lista de ingredientes y sugerencias relacionadas.
- `/favoritos` — Recetario personal guardado con `localStorage`, notas editables por platillo y respaldo en `/api/favoritos`.

## 🛠️ Instalación y Uso Local

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DE_TU_REPOSITORIO_GITHUB>
   cd explorador-recetas
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Copia el archivo de ejemplo:
   ```bash
   cp .env.example .env.local
   ```

4. **Ejecutar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🤖 Documentación de Desarrollo
Consulta el archivo [`VIBE_CODING.md`](./VIBE_CODING.md) para conocer los prompts, iteraciones, decisiones técnicas y resolución de errores durante la construcción del proyecto.
