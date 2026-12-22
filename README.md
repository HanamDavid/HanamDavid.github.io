# Juan David Guarnizo · Nocturno

Portafolio personal construido con **Astro 6, Tailwind CSS 4, TypeScript y Markdown**. Nocturno (la propuesta A) es el diseño oficial: azul profundo, luz de luna, retrato en tres exposiciones y una experiencia inspirada en el mar, la música y el oficio de construir con sentido.

## Empezar

Requiere Node.js **22.12 o superior**.

```sh
npm ci
npm run dev
```

Abrir `http://localhost:4321`.

| Comando                | Para qué sirve                                                   |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Desarrollar con actualización automática                         |
| `npm run check`        | Revisar tipos, componentes Astro y contenido                     |
| `npm run build`        | Generar el sitio estático en `dist/`                             |
| `npm run preview`      | Revisar la compilación de producción                             |
| `npm run test:content` | Comprobar portada, secciones, audio y estudios después del build |

No editar `dist/`, `.astro/` ni `node_modules/`: son archivos generados.

## Las tres secciones

| Sección   | Inglés (por defecto) | Español        |
| --------- | -------------------- | -------------- |
| Inicio    | `/`                  | `/es/`         |
| Cuaderno  | `/blog/`             | `/es/blog/`    |
| Proyectos | `/work/`             | `/es/trabajo/` |

El inglés es el idioma por defecto y no lleva prefijo; el español vive bajo `/es/`. El botón **EN / ES** de la esquina superior derecha lleva a la misma página en el otro idioma, usando las `alternates` que cada vista pasa al layout. Si la página no existe en el otro idioma (por ejemplo, un artículo sin traducir), lleva al índice de su sección.

Cada artículo y proyecto tiene su propia página. Las rutas anteriores de arquitectura, atelier y biografía siguen funcionando con la nueva estructura visual. `/va`, `/vb` y `/vc` redirigen a la portada oficial.

El audio continúa al navegar entre páginas gracias a las transiciones de Astro. Una recarga completa o abrir otra pestaña inicia una nueva sesión.

## Dónde modificar cada cosa

| Quiero cambiar…                                             | Archivo                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------ |
| Textos de la portada en ambos idiomas (`es ? '…' : '…'`)    | `src/components/editions/Edition.astro`                      |
| Cabecera, selector de idioma, pie, metadatos y reproductor  | `src/layouts/NocturneLayout.astro`                           |
| Colores, tamaños, espaciados, hover y animaciones oficiales | `src/styles/nocturne.css`                                    |
| Composición base de Nocturno                                | `src/styles/editions/editions.css`                           |
| Utilidades Tailwind, fuentes y animaciones originales       | `src/styles/global.css`                                      |
| Cursor, magnetismo y perspectiva                            | `src/components/ui/Cursor.astro`                             |
| Audio, ondas de agua, viento, parallax y revelados          | `src/components/editions/experience.ts`                      |
| Retrato con tres exposiciones                               | `src/components/editions/Portrait.astro`                     |
| Capas originales del retrato                                | `src/assets/portrait/`                                       |
| Fig. II · Improvisation, collage original                   | `src/components/folio/GuitarCollage.astro`                   |
| Página del cuaderno / plantilla de artículo                 | `src/views/BlogIndex.astro` / `src/views/BlogPost.astro`     |
| Índice de proyectos / estudio individual                    | `src/views/WorkIndex.astro` / `src/layouts/WorkLayout.astro` |
| Retrospectivas y contenido de diagramas                     | `src/data/project-analysis.ts`                               |
| Renderizado e interacción de diagramas                      | `src/components/nocturne/SystemDiagram.astro`                |
| Experiencia laboral (portada y Sobre mí)                    | `src/data/experience.ts`                                     |
| Lista de resultados de cada estudio                         | `src/components/nocturne/ProjectEvidence.astro`              |
| Nombre y enlaces a GitHub y LinkedIn                        | `src/data/site.ts`                                           |
| Citas con obra y referencia Bekker                          | `src/data/aristotle.ts`                                      |
| Reglas del contenido obligatorio                            | `src/content.config.ts`                                      |

Los estilos se cargan en este orden: `global.css`, `editions.css`, `nocturne.css`. Para ajustes del diseño oficial, empezar por `nocturne.css`. Tailwind 4 se configura en CSS; no hay `tailwind.config.js`.

### Tamaño del texto

Todos los `font-size` de `editions.css`, `nocturne.css`, `project-bento.css` y `blog-blocks.css` se multiplican por `--type-scale`, declarado al inicio de `src/styles/editions/editions.css` (`1.08` por defecto). Para agrandar o reducir todo el texto a la vez, cambiar ese único valor; los espaciados no se ven afectados. Al añadir estilos nuevos, seguir el mismo patrón: `font-size: calc(14px * var(--type-scale));`.

### Portada y textos en dos idiomas

La portada recibe `lang` desde `src/pages/index.astro` (`en`) y `src/pages/es/index.astro` (`es`). Al cambiar una frase, editar las dos versiones en `Edition.astro`. Los textos del reproductor y de los sonidos están en el layout y en el mapa `t` de `experience.ts`, que lee `document.documentElement.lang`.

## Añadir un artículo

Crear `src/content/blog/es/mi-nuevo-articulo.md`:

```md
---
title: El cuidado de los detalles invisibles
description: Una nota sobre arquitectura, atención y claridad.
lang: es
date: 2026-10-28
tags: [Ingeniería, Arquitectura]
draft: false
---

## Una pregunta para empezar

Aquí comienza el artículo. Puedes usar **negritas**, _cursivas_, listas,
enlaces y bloques de código con su lenguaje.

> Una idea que merece una pausa.
```

El nombre del archivo define la URL: `/es/blog/mi-nuevo-articulo/`. Se añade automáticamente al cuaderno, al RSS y, según su fecha, a la selección de portada. Los artículos se ordenan del más reciente al más antiguo. `draft: true` los excluye del sitio y del RSS.

**Imagen del artículo o proyecto.** Cada ensayo (`src/content/blog`) y cada proyecto (`src/content/works`) puede llevar su propia imagen. Aparece enmarcada junto al título (`src/components/ui/FramedCover.astro`), en las tarjetas de Proyectos y en las miniaturas de la portada y del cuaderno. Guarda la imagen en `src/assets/covers/` (WebP o JPG, unos 2000 px como máximo) y añade al frontmatter:

```yaml
cover: ../../../assets/covers/greek-theatre.webp
coverAlt: "Descripción de la imagen para quien no puede verla."
coverCaption: "Texto breve bajo el marco"
coverFocus: "50% 45%"
```

`coverFocus` es el punto que se conserva al recortar (horizontal y vertical); por defecto, el centro. Solo `cover` es necesario. Sin él, las miniaturas usan la luna (`src/assets/photos/moon.webp`) y el título no lleva imagen. Los logos de los sellos de contacto están en `src/assets/marks/`. Astro optimiza el tamaño y el formato al compilar.

Para traducirlo, crear `src/content/blog/en/mi-nuevo-articulo.md`, conservar el mismo nombre y usar `lang: en`. El cuerpo y los metadatos deben estar traducidos. La versión inglesa se publica en `/blog/mi-nuevo-articulo/`.

## Añadir un proyecto

### 1. Escribir el estudio

Crear `src/content/works/es/mi-proyecto.md`. Esta plantilla incluye los campos obligatorios:

```md
---
title: Mi proyecto
lang: es
order: 5
kicker: Sistemas distribuidos · Proyecto personal
summary: Qué construiste y por qué merece atención.
role: Ingeniero de software
period: 2026
repo: https://github.com/HanamDavid/mi-proyecto
stack: [TypeScript, PostgreSQL, Docker]
problem: El problema concreto que necesitaba resolverse.
context: Las condiciones y restricciones reales del proyecto.
decisions:
  - title: Una decisión relevante
    context: Qué hacía necesaria esta decisión.
    decision: Qué elegiste y por qué.
    consequence: Qué mejoró y qué costo introdujo.
outcomes:
  - Un resultado documentado y verificable.
  - Un límite que todavía merece atención.
---

## La forma del problema

Explica el proceso con tus propias palabras.

## Lo que haría distinto

Describe un aprendizaje concreto.
```

`order` determina la posición en la portada y en Proyectos. Para un repositorio privado, omitir `repo` y añadir `private: true`. Puedes añadir varias decisiones y resultados.

### 2. Añadir la retrospectiva y el mapa

En `src/data/project-analysis.ts`, copiar una entrada existente y usar como clave el nombre del archivo (`'mi-proyecto'`). Cada entrada contiene:

- `lesson`: aprendizaje principal.
- `limitation`: limitaciones y cuestiones abiertas.
- `next`: siguiente iteración propuesta.
- `nodes`: **seis componentes**, cada uno con un `id` único, `title` y `detail`.
- `flow`: **seis etiquetas** que describen el flujo, en el mismo orden que `nodes`.

Los textos usan `{ es: 'Texto en español', en: 'English text' }`. Dentro del archivo también existen los auxiliares `text(es, en)` y `node(id, títuloEs, títuloEn, detalleEs, detalleEn)` para evitar repetir la estructura.

El mapa actual dispone seis nodos en dos filas y los conecta en orden: tres arriba de izquierda a derecha y tres abajo de derecha a izquierda. Los botones permiten seleccionar un componente y alternar sus etiquetas de arquitectura y flujo. Si necesitas otra topología, editar `positions` y `edges` en `SystemDiagram.astro` y adaptar la validación del número de nodos.

La compilación informa si falta el análisis de un proyecto. No hace falta crear una ruta manual: Astro genera las páginas a partir del contenido.

### 3. Añadir código y gráficos, si corresponde

Los ejemplos de código son opcionales en el front matter del proyecto:

```yaml
snippets:
  - label: Puerto de salida
    file: repository.ts
    lang: ts
    code: |
      export interface Repository {
        find(id: string): Promise<unknown>;
      }
```

Se renderizan con resaltado de sintaxis y se pueden desplegar dentro del estudio.

`ProjectEvidence.astro` muestra los resultados. Para añadir una gráfica a un proyecto, incorporar su caso usando datos documentados y una descripción legible. Conservar las unidades, la fuente y los límites de la medición. No sustituir datos faltantes por cifras ilustrativas que parezcan resultados reales.

Para traducir el proyecto, crear el mismo archivo en `src/content/works/en/` con `lang: en`. El análisis y los diagramas ya contienen ambos idiomas en la entrada compartida.

## Imágenes y retrato

Guardar imágenes nuevas en `src/assets/` e importarlas con `Image` o `Picture` de `astro:assets`. Astro genera variantes optimizadas; usa `widths`, `sizes`, un texto alternativo descriptivo y `loading="lazy"` para imágenes fuera de la entrada.

Las fotografías de `inspiracion/` también pueden importarse, como la luna actual. Para archivos que deban conservar una URL literal, usar `public/` y referenciarlos desde `/`.

Las tres imágenes de `src/assets/portrait/` deben conservar las mismas dimensiones y alineación. Sustituirlas por fotos con recortes distintos rompe el efecto de eco. El collage de guitarra usa tres recortes de la misma fotografía; sus posiciones y velocidades están en `GuitarCollage.astro`.

## Citas y frases personales

Las frases sobre belleza y trascendencia viven en la portada; son independientes de las citas filosóficas. Para insertar una cita del catálogo:

```astro
---
import Aristotle from '../components/nocturne/Aristotle.astro';
---
<Aristotle id="learn-by-doing" lang="es" />
```

Ajustar el import a la ubicación del archivo. `compact` muestra una versión más breve visualmente. Añadir citas nuevas en `src/data/aristotle.ts` con un identificador único, traducción, obra y referencia. Evitar atribuciones populares no verificadas.

## Música y sonidos

El archivo servido es `public/audio/clair-de-lune.mp3`. El MP3 original del root queda como fuente; cambiar solo ese original no modifica el audio publicado. El MP3 de la raíz es solo una copia local y no se versiona. Para sustituir la pieza, reemplazar el archivo servido o editar `src` en `NocturneLayout.astro`, junto con los textos de los controles (en ambos idiomas) en `experience.ts`.

En `mountSound()`:

- `audio.volume = .28` controla el volumen de la pieza.
- `loop` se declara en el elemento `<audio>` del layout.
- El botón principal reproduce o pausa.
- El botón `✧` activa los sonidos de interacción de forma independiente.
- Frecuencias, volúmenes y duración de esos sonidos están en el bucle de osciladores.

Los navegadores pueden bloquear el sonido automático. En ese caso, el primer clic o el botón del reproductor inicia la música. Al navegar dentro del sitio se conservan el audio, la posición de la pieza y una pausa elegida por el visitante. No quitar `transition:persist` del audio ni del reproductor si quieres mantener esta continuidad.

## Ajustar movimiento, luz y hover

| Efecto                    | Cómo ajustarlo                                                                          |
| ------------------------- | --------------------------------------------------------------------------------------- |
| Ritmo de las transiciones | `--ease-water` y las duraciones en `nocturne.css`                                       |
| Parallax multicapa        | `data-depth` en el layout y en la portada; la interpolación está en `mountAtmosphere()` |
| Ondas de agua             | Duración `2300`, radio `175`, número de anillos y opacidad en `mountAtmosphere()`       |
| Estela de viento          | Vida `1100`, distancia y opacidad de `wind` en `mountAtmosphere()`                      |
| Luz que sigue el cursor   | `.light-field` y `[data-spotlight]`                                                     |
| Halo y eco del retrato    | `.portrait-halo` y `.portrait-exposure` en `nocturne.css`                               |
| Cursor y magnetismo       | `Cursor.astro`                                                                          |
| Movimiento de la guitarra | `crops`, `--px-from` y `--px-to` en `GuitarCollage.astro`                               |

Atributos reutilizables:

```html
<a href="/es/trabajo/" data-magnetic>Explorar proyectos</a>
<figure data-tilt data-cursor="view" data-cursor-label="Contemplar">…</figure>
<section data-spotlight>…</section>
<div class="reveal">Contenido que aparece al entrar en pantalla</div>
```

Las ondas usan canvas y no bloquean clics. El ciclo de animación se detiene cuando los efectos se disipan. Los listeners, observadores y ciclos se limpian al cambiar de página. Mantener esa limpieza al añadir interacciones.

Respetar `prefers-reduced-motion`: sin parallax, ondas, estelas ni cursor personalizado. En pantallas táctiles se conserva el cursor nativo. La información debe seguir visible sin JavaScript.

## Modo claro y oscuro

El sitio sigue la preferencia del navegador (`prefers-color-scheme`) hasta que el visitante usa el botón luna/sol del rail; su elección se guarda en `localStorage` (`theme`) y se mantiene al navegar. El modo claro es crema con tinta azul marino y vive en `src/styles/nocturne-light.css`: las variables al inicio definen la paleta. Diagramas, tarjetas de proyecto, ilustraciones y código se conservan como placas azul marino (lista `:is(...)` en la sección *Night plates*); para añadir otro bloque nocturno, agrega su clase ahí.

## Verificar y publicar

```sh
npm run check
npm run build
npm run test:content
npm run preview
```

En la vista previa, comprobar escritorio y móvil, navegación entre las tres secciones, lectura de artículos, diagramas, enlaces, música, pausa y movimiento reducido. Al añadir un proyecto, revisar también su estudio individual.

El workflow existente `.github/workflows/gh-pages.yml` compila al hacer push a `main` y publica `dist/` en `gh-pages`. La URL oficial se configura en `astro.config.mjs` y `src/data/site.ts`. Este rediseño no hace push ni despliegue por sí mismo.

## Copias conservadas

- `docs/nocturno.md`: alcance y criterios del diseño oficial.
- `docs/guia-proyectos-y-cuaderno.pdf`: guía ilustrada (12 páginas) para crear artículos y estudios de proyecto. Su fuente es `docs/guia-proyectos-y-cuaderno.html`; para regenerarla, imprimirla a PDF (A4, sin márgenes) desde Chromium con acceso a archivos locales, ya que carga las fuentes desde `node_modules/@fontsource-variable/`.
- `temp/` (solo local, ignorado por git): diseño previo, `todo.md` original y propuestas A/B/C. El diseño previo también está en el historial de git, en el commit `4f66d8c`.

`docs/` y `temp/` no forman parte de las páginas publicadas. No copiarlos dentro de `src/pages/`.

## Bloques especiales del cuaderno

Para combinar texto y bloques personalizados, crear un artículo `.mdx` en `src/content/blog/es/` con el mismo front matter de los artículos Markdown. El ejemplo completo está en `la-belleza-de-lo-que-permanece.mdx`.

Importar los componentes desde `../../../components/blog/`:

```mdx
import Citation from '../../../components/blog/Citation.astro';
import Note from '../../../components/blog/Note.astro';
import Illustration from '../../../components/blog/Illustration.astro';

<Citation quoteId="desire-to-know" />

<Note title="Una idea que merece atención" kind="observation">
El texto de tu nota.
</Note>

<Illustration scene="sea" title="Un claro de luna" />
```

Componentes disponibles: `Lede` (introducción), `Citation` (cita con autor y fuente o identificador del catálogo), `Figure` (imagen con texto alternativo, pie y crédito), `Note` (observation, question o principle), `Illustration` (sea o architecture) y `Pause` (separador ornamental).

Para una foto, importar el archivo y pasarlo a `Figure` mediante `src={foto}`, junto con `alt`, `caption` y `credit`. Las variantes son `wide`, `arch` y `contained`. Las imágenes referenciadas mediante una URL necesitan `width` y `height`. Los estilos están en `src/styles/blog-blocks.css`.

La constelación bento de proyectos se modifica en `ProjectBento.astro`, sus ilustraciones en `ProjectGlyph.astro` y su apariencia en `src/styles/project-bento.css`. Sus filtros son accesibles por teclado y las animaciones respetan movimiento reducido.

### Error `MissingSharp` al abrir imágenes

Sharp es una dependencia explícita del proyecto. Si una instalación anterior quedó incompleta, detener el servidor y ejecutar:

```sh
npm install --include=optional
npm run dev
```

Los paquetes opcionales incluyen los binarios de procesamiento de imágenes para tu plataforma.
