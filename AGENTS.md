# Portafolio de Daniella Arteaga

Sitio web personal (portafolio) de una sola página, bilingüe (español / inglés), desplegado en Vercel desde `main`.
Este archivo es para cualquier agente de IA que trabaje en el repo. Léelo completo antes de cambiar nada.

## Lo primero: cómo se trabaja aquí

- **Idioma de trabajo:** responde a la persona usuaria en español. El código, los nombres de archivos y los commits van en inglés.
- **Cambios pequeños y enfocados.** No refactorices ni "mejores" código que no se pidió. Si ves algo raro, menciónalo, no lo arregles por tu cuenta.
- **Nunca inventes datos personales.** Fechas, empresas, cargos, métricas, links o logros salen únicamente de lo que la persona te dé (hoja de vida, textos, fotos). Si falta un dato, deja el campo vacío (`""`) y pregunta.
- **No hagas `git push` ni commit** sin que la persona lo pida. Cada push a `main` publica el sitio.
- **Antes de dar algo por terminado**, corre `npm run typecheck && npm run build`. Si fallan, dilo tal cual y arréglalo.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** + **Tailwind CSS v4**. Gestor de paquetes: `npm`.
- Esta versión de Next.js tiene cambios importantes frente a lo que muchos modelos conocen (Cache Components activo, `proxy.ts` en lugar de `middleware.ts`, `next/root-params`). **Antes de escribir código de Next.js, lee la guía correspondiente en `node_modules/next/dist/docs/`.**
- Despliegue: Vercel, configurado con `vercel.json` (`"framework": "nextjs"`).

## Comandos

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Servidor local en http://localhost:3000 |
| `npm run typecheck` | Verifica tipos **y que `es.json` y `en.json` tengan la misma forma** |
| `npm run lint` | ESLint |
| `npm run build` | Build de producción (lo mismo que hará Vercel) |

## Estructura

```
src/
  app/
    [lang]/                 # Todas las rutas viven bajo el idioma: /en, /es
      layout.tsx            # Layout raíz (<html lang>, fuentes, metadata)
      page.tsx              # Página principal (un solo scroll)
      dictionaries.ts       # Textos de la interfaz (botones, metadata, selector de idioma)
      dictionaries/en.json  # y es.json
    globals.css             # Tailwind + tokens del diseño
  content/                  # ← CONTENIDO DE LA HOJA DE VIDA (ver abajo)
    site.json               # Datos que no se traducen (nombre, correo, links, PDFs)
    es.json / en.json       # Textos traducibles del portafolio
    index.ts                # getContent() y getSite()
    README.md               # Guía: qué dato de la hoja de vida va en qué campo
  proxy.ts                  # Redirige "/" al idioma del navegador (en o es)
design/
  arrakis-desktop.html      # Referencia visual aprobada (exportada de Stitch)
public/
  cv/                       # PDFs de la hoja de vida: cv-es.pdf y cv-en.pdf
```

## Diseño aprobado: versión "Arrakis" (dunas)

El diseño se hizo en Google Stitch (proyecto "Botanical Interactive Portfolio"). **Se usa únicamente la versión Arrakis / dunas**
(escritorio y móvil). La versión de flores ("Herbario Vivo"), la "Edición Cinética" y su design system **están descartadas: no las uses.**

- Referencia de escritorio: `design/arrakis-desktop.html` (HTML con Tailwind por CDN). El sitio ya está implementado a partir de él; úsalo solo como guía visual.
- Secciones, en orden: `inicio`, `acerca`, `proyectos`, `experiencia`, `laboratorio`, `stack`, `contacto`.
- En móvil: barra de navegación inferior fija, proyectos en carrusel horizontal con snap, escala tipográfica más pequeña.
- Interactividad del diseño: dunas procedurales en canvas, "gusanos" y partículas de fondo, ondas sísmicas al hacer clic ("Pulso" / "Onda Sísmica"), laboratorio con sliders (viento, frecuencia, partículas), chips de habilidades, filtro de proyectos y modal de detalle.
- Todo lo animado debe respetar `prefers-reduced-motion`.

### Tokens (pasarlos a `@theme` en `globals.css`; el diseño solo tiene modo oscuro)

| Token | Valor | Token | Valor |
| --- | --- | --- | --- |
| surface | `#0F0B08` | primary (naranja especia) | `#EA862B` |
| surface-low | `#17110C` | on-primary | `#120A03` |
| surface-card | `#1F1711` | primary-container | `#3D2109` |
| surface-high | `#2B2017` | secondary (azul) | `#38BDF8` |
| on-surface | `#F4E9D8` | secondary-container | `#0C2D42` |
| on-surface-variant | `#C9B8A3` | tertiary (arena dorada) | `#D4A853` |
| outline | `#523F2D` | tertiary-container | `#33250B` |

- **Fuentes** (usar `next/font/google`, no el `<link>` del HTML): `Shippori Mincho` (títulos), `Sora` (cuerpo), `Spline Sans Mono` (etiquetas, fechas, metadatos).
- **Escala tipográfica (escritorio):** display-lg 68px · display-md 48px · headline-lg 34px · headline-md 26px · headline-sm 21px · body-lg 18px · body-md 15px · label-lg/md/sm 14/13/12px.
- **Espaciado:** 4 / 8 / 16 / 24 / 32px; separación entre secciones 72px (48px en móvil).
- **Forma:** esquinas casi rectas (`rounded-sm`), bordes `outline` de 1px y sombra dura `4px 4px 0 #2B2017` en tarjetas.
- **Iconos:** Material Symbols Outlined.

## Idiomas (i18n)

- Idiomas: `es` y `en`. Rutas `/es` y `/en`. Sin idioma en la URL, `proxy.ts` redirige según el navegador.
- Sin librerías de i18n: se usa el patrón nativo de Next.js (`[lang]` + diccionarios JSON + `next/root-params`).
- **Regla de oro:** todo texto visible está en un JSON y existe en **ambos** idiomas. Nunca dejes texto fijo en un componente.
- Para agregar un idioma: crea su JSON en `dictionaries/` y en `content/`, y regístralo en `dictionaries.ts` y `content/index.ts` (y en `proxy.ts`).

## Contenido de la hoja de vida (lo más importante para este agente)

Toda la información personal vive en `src/content/`. **Para llenar el portafolio solo se editan esos archivos**, no los componentes.
Lee `src/content/README.md`: dice qué dato de la hoja de vida va en qué campo, en qué formato, y qué hacer con lo que falte.

Reglas:

1. `es.json` y `en.json` deben tener **exactamente la misma forma** (mismas claves). Luego de editar, corre `npm run typecheck`: falla si difieren.
2. Los datos que no cambian entre idiomas (links, años, stack tecnológico, correo) van iguales en ambos archivos o en `site.json`.
3. El contenido actual es **texto de ejemplo generado por el diseño** (nombres de empresas, proyectos, métricas, tecnologías). Es ficticio y hay que **reemplazarlo todo** con datos reales. No dejes mezclados datos reales con los de ejemplo.
4. Si un campo no aplica (p. ej. un proyecto sin link), déjalo como `""`. Los componentes deben ocultar lo que esté vacío.
5. Puedes agregar o quitar elementos de las listas (`projects.items`, `experience.items`, etc.); las claves de cada elemento no cambian. Hazlo igual en ambos idiomas.
6. Traduce con naturalidad, respetando la voz del diseño: directa, técnica y cálida. Los términos técnicos (Rust, WebGL, PyTorch) no se traducen.
7. Imágenes de proyectos: archivos en `public/projects/` y la ruta en el campo `image` (p. ej. `"/projects/mi-proyecto.webp"`). PDFs de la hoja de vida: `public/cv/cv-es.pdf` y `public/cv/cv-en.pdf`.

## Código del sitio

- `src/app/[lang]/page.tsx` arma la página; cada sección es un componente en `src/components/site/`.
- `src/components/dune/` contiene lo interactivo: `DuneProvider` (estado compartido: viento, frecuencia, densidad, pulsos sísmicos), los canvas (fondo ambiental, portada, laboratorio) y el parallax. Los canvas leen el estado desde un `ref` mutable para no re-renderizar en cada frame; no lo cambies a `useState`.
- `dune/sandworm.ts` es el motor de los Shai-Hulud (canvas puro, sin React); `AmbientCanvas` los instancia. Nunca modifiques `sim.current` desde un componente: usa sus métodos (`kick`, `decay`) o el `DuneProvider`.
- Animación al hacer scroll: `RevealSection` + `revealItem()` (cada elemento aparece al entrar en pantalla; los que entran juntos se escalonan), `DecodedHeading` (títulos que se "decodifican"), `Contour` (curvas que se trazan), `ExperienceConduit` y `ScrollEffects` (ciclo atardecer → noche → amanecer, barra de progreso y tormenta de arena según la velocidad del scroll). El contenido siempre está en el HTML; el CSS que lo oculta solo actúa con JavaScript activo y sin `prefers-reduced-motion`. Mantén ese cuidado en cualquier efecto nuevo.
- Elementos `position: fixed` van **fuera** de `ShakeRoot` (el temblor usa `transform`, que rompería el `fixed`). `ShakeRoot` lleva `z-20` a propósito: sin él, el contenido queda debajo del canvas mientras dura el temblor.
- Los íconos son de `lucide-react`. Los colores/tipografías son utilidades de Tailwind definidas en `globals.css` (`bg-surface-card`, `text-primary`, `font-label`, `shadow-dune`, etc.).
- Los textos fijos de la interfaz (botones, etiquetas, aria) están en `src/app/[lang]/dictionaries/*.json`; los datos de la hoja de vida, en `src/content/`.

## Pendiente / aún no implementado

- Formulario de contacto: hoy abre el correo del usuario con `mailto:` hacia `site.json` → `email`; si ese campo está vacío solo muestra un aviso. El envío real (servicio de correo, validación, anti-spam) se define después. No conectes ningún servicio sin preguntar.
- Botón de descarga de la hoja de vida (PDF): las rutas ya existen en `site.json` → `resume`, falta subir los archivos y mostrar el botón.
- Imágenes reales de proyectos (hoy cada proyecto usa un dibujo generativo si `image` está vacío).
- Dominio propio (hoy se usa el dominio `.vercel.app`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
