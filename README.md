# Academia de Natación Croll Sport — Verano 2027

Landing page oficial para la temporada **Verano 2027** de la **Academia de Natación Croll Sport**, dirigida por el **Prof. Roger Montufar Villena** en **Cruce Penal – Socabaya (Arequipa, Perú)**.

## Stack tecnológico

- **[Astro 7](https://astro.build/)** — generación estática ultrarrápida y optimización responsiva de imágenes.
- **[Tailwind CSS v4](https://tailwindcss.com/)** (`@tailwindcss/vite`) — diseño responsivo *mobile-first* y animaciones CSS ligeras.
- **TypeScript** — datos tipados y verificación estática con `astro check`.
- **Sharp** — conversión y optimización local de fotografías y emblema a formato `.webp`.

## Características principales

- **Portada con cuenta regresiva** hacia el inicio oficial (**martes 05 de enero de 2027**) y llamados directos a WhatsApp.
- **Beneficios y metodología** en diseño Bento equilibrado: 3 profesores por turno, grupos reducidos, piscina temperada y seguridad permanente.
- **Presentación del Prof. Roger Montufar Villena** con fotografía real optimizada a WebP.
- **Guía interactiva de los 4 estilos de natación** (*Crol*, *Espalda*, *Pecho* y *Mariposa*) con pestañas accesibles.
- **Horarios y turnos** (*Martes – Jueves – Sábados*: `9:00 a. m.`, `10:00 a. m.` y `11:00 a. m.`) con preselección directa al formulario.
- **Preinscripción por WhatsApp sin backend** que genera el mensaje listo para enviar a `968 562 703` o `941 413 884`.
- **Preguntas frecuentes** en acordeón nativo y **ubicación interactiva** con Google Maps.

## Comandos principales

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo local
npm run dev

# Verificar tipos de Astro y TypeScript
npm run check

# Compilar sitio estático para producción en dist/
npm run build

# Vista previa local de la compilación de producción
npm run preview

# Optimizar nuevas imágenes colocadas en raw-assets/ a WebP
npm run optimize:images
```

## Personalización rápida

- **Datos de la academia, horarios, teléfonos, FAQ y estilos:** edita [`src/data/academy.ts`](src/data/academy.ts).
- **Reemplazar o añadir fotografías:** coloca tus imágenes originales en la carpeta `raw-assets/` y ejecuta `npm run optimize:images` para generar automáticamente las versiones `.webp` en `src/assets/images/`.
