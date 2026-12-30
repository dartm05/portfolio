# Contenido del portafolio (hoja de vida)

Esta carpeta es **la única que hay que editar para llenar el portafolio con la información de Daniella**.
Los componentes leen estos archivos; no se toca código para cambiar textos.

## Archivos

| Archivo | Qué contiene |
| --- | --- |
| `site.json` | Datos que **no se traducen**: nombre, iniciales, correo, ubicación, links y rutas de los PDF de la hoja de vida. |
| `es.json` | Textos del portafolio en **español**. |
| `en.json` | Los mismos textos en **inglés**. Debe tener la misma forma que `es.json`. |

> Estado actual: todo es **texto de ejemplo ficticio** generado por el diseño. Hay que reemplazarlo por los datos reales.

## Dónde va cada dato de la hoja de vida

| Dato en la hoja de vida | Archivo → campo |
| --- | --- |
| Nombre completo | `site.json` → `name` (y `initials` con las iniciales) |
| Correo, ciudad / país | `site.json` → `email`, `location` |
| GitHub, LinkedIn, sitio web, otra red | `site.json` → `links.github`, `links.linkedin`, `links.website`, `links.other` (URL completa; vacío si no hay) |
| PDF de la hoja de vida | Subir a `public/cv/cv-es.pdf` y `public/cv/cv-en.pdf` (las rutas ya están en `site.json` → `resume`) |
| Titular / especialidad (frase grande de la portada) | `hero.headline` → `before` + `highlight` + `after`. Se lee junto: "antes **destacada** después". La palabra destacada sale en color. |
| Presentación breve (1–2 frases bajo el titular) | `hero.intro` |
| Etiqueta pequeña sobre el titular (p. ej. "SISTEMAS · ED. 2026") | `hero.badge` |
| Palabras clave / especialidades (cinta que se desplaza) | `hero.marquee` (lista de textos cortos, en mayúsculas) |
| Sobre mí / perfil | `about.summary` (un párrafo corto) |
| Áreas de habilidad (3 chips con descripción) | `about.skills[]` → `id`, `label`, `description` |
| Proyectos | `projects.items[]` (ver abajo) |
| Categorías para filtrar proyectos | `projects.filters[]` → `id` y `label`. Cada proyecto usa un `id` en su `category` |
| Experiencia laboral / académica | `experience.items[]` → `period`, `company`, `role`, `summary` |
| Tecnologías / herramientas / publicaciones destacadas | `stack.items[]` → `category`, `name`, `highlight` |
| Mensaje de invitación a escribir | `contact.intro` (puede quedar vacío) |

### Un proyecto (`projects.items[]`)

```json
{
  "id": "nombre-en-minusculas-sin-espacios",   // igual en es y en; sin tildes ni espacios
  "category": "ia",                              // debe existir en projects.filters[].id
  "label": "IA & DATOS",                         // etiqueta corta sobre el título
  "title": "Nombre del proyecto",
  "summary": "Una línea para la tarjeta.",
  "details": "Descripción completa que se ve en la ventana de detalle.",
  "stack": ["Python", "PyTorch"],                // tecnologías, iguales en ambos idiomas
  "year": "2025",
  "url": "",                                     // demo o sitio; "" si no hay
  "repo": "",                                    // repositorio; "" si no hay
  "image": ""                                    // "/projects/archivo.webp" o ""
}
```

### Un trabajo (`experience.items[]`)

```json
{
  "period": "2024 — PRESENTE",     // en inglés: "2024 — PRESENT"
  "company": "Nombre de la empresa o institución",
  "role": "Cargo",
  "summary": "Una o dos frases con lo más relevante."
}
```

El orden de las listas es el orden en pantalla. **Experiencia: de lo más reciente a lo más antiguo.**

## Cómo llenar el contenido (pasos para el agente)

1. Lee la hoja de vida completa que te dé la persona. Si falta algo importante (correo, links, fechas), pregúntalo.
2. Escribe primero `es.json` (o el idioma en que esté la hoja de vida) y luego traduce a `en.json` con la **misma estructura**.
3. Reemplaza **todo** el texto de ejemplo; no dejes proyectos, empresas ni métricas ficticias. Si hay menos elementos reales que los de ejemplo, elimina los sobrantes (en ambos idiomas).
4. No inventes ni "mejores" datos: nada de métricas, fechas o logros que no estén en la hoja de vida. Redactar mejor es válido; añadir hechos no.
5. Mantén los textos cortos: las tarjetas y chips están pensados para frases breves.
6. Corre `npm run typecheck`. Si falla, `es.json` y `en.json` no tienen la misma forma: corrígelo.
7. Revisa el resultado con `npm run dev` en `/es` y `/en`.

## Lista de seguimiento

Marca cada punto cuando tenga información real (en ambos idiomas):

- [ ] `site.json` (nombre, correo, ubicación, links)
- [ ] PDFs de la hoja de vida en `public/cv/`
- [ ] Portada (`hero`)
- [ ] Sobre mí (`about`)
- [ ] Proyectos (`projects`) + imágenes
- [ ] Experiencia (`experience`)
- [ ] Stack e investigación (`stack`)
- [ ] Contacto (`contact`)
