# Fotos del sitio

Esta carpeta es donde se suben las fotos reales del sitio. Cada hueco de foto
de la web corresponde a una ruta de archivo exacta aquí dentro. Mientras el
archivo no exista, esa foto se muestra como un marcador gris ("Imagen de
proyecto · sustituir") — así se ve de un vistazo qué falta por subir.

## Cómo subir una foto

1. Localiza la ruta del hueco que quieres rellenar en la lista de abajo.
2. Guarda tu foto con ese nombre exacto dentro de esta carpeta, en formato
   `.jpg`, `.jpeg`, `.png` o `.webp` (solo uno de los cuatro por hueco).
3. Sube el cambio (commit) al repositorio. No hace falta tocar ningún
   archivo de código: la foto aparece sola en su sitio, recortada
   automáticamente a la proporción de ese hueco.

Ejemplo: para la foto de portada del proyecto "Meliá Habana",
guarda el archivo en `src/assets/images/proyectos/melia-habana/hero.jpg`.

## Huecos disponibles

- `servicios/<slug-de-la-solución>` — foto de cada solución, en la portada y en
  **Soluciones**. Slugs actuales: `mobiliario-y-carpinteria`,
  `banos-y-equipamiento`, `iluminacion`, `textiles-y-descanso`,
  `solarium-y-exteriores`, `restauracion`.
- `como-trabajamos/<ancla>` — foto de cada fase de **Cómo trabajamos**, dentro
  de la página **Sobre Efilogic**. Anclas actuales: `estudio-previo`,
  `prototipado`, `control-calidad`, `logistica`, `instalacion`.
- `sobre-efilogic/restaurante` — foto única de la página **Sobre Efilogic**.
- `contacto/` — la foto de la página **Contacto** (`lobby-iluminacion-indirecta`, el lobby del Valentin Somni, bajo los
  datos y a la altura del formulario). Se importa directamente en
  `src/pages/Contact.tsx`.
- `proyectos/<slug-del-proyecto>/hero` — foto principal del proyecto (se usa
  tanto en el listado de **Proyectos** como en la ficha del proyecto).
- `proyectos/<slug-del-proyecto>/habitacion` — foto de habitación, en la
  galería de la ficha del proyecto.
- `proyectos/<slug-del-proyecto>/detalle` — foto de detalle de materiales.
- `proyectos/<slug-del-proyecto>/zona-comun` — foto de zona común.
- `proyectos/<slug-del-proyecto>/restaurante` — foto de restaurante.
- `proyectos/<slug-del-proyecto>/galeria/` — carpeta opcional con todas las
  fotos extra que quieras. Se muestran al final de la galería, ordenadas por
  nombre (usa `01-`, `02-`…). El nombre sin número se usa como texto
  alternativo, así que descríbelo: `01-terraza-vistas-mar.webp`.
  Proyectos publicados: `melia-trinidad-peninsula`, `sercotel-canteras`,
  `valentin-somni`, `valentin-grand-park`, `arguineguin-park`,
  `hd-lobos-natura`, `melia-turquesa-hicacos`,
  `pierre-vacances-puerto-de-la-luz`. Los demás
  esperan fotos en `PROJECTS_PENDIENTES` (`src/content/site.ts`): para
  reactivar uno, sube aquí sus fotos y mueve su ficha a `PROJECTS`.
- `recursos/<slug-del-recurso>/portada` — foto de portada de cada recurso
  (se usa tanto en la tarjeta del listado como en el artículo).
  Slugs actuales: `guia-ffe-hotelero`, `calendario-ffe-aperturas`,
  `embalaje-a-medida-piezas-singulares`.

Si en el futuro se añade un nuevo servicio, proyecto o recurso en
`src/content/site.ts`, su hueco de foto aparece solo siguiendo el mismo
patrón de ruta (usa su `slug` tal cual está en ese archivo).

## Fotos de marca (logo, portada de inicio)

El logo y las fotos fijas de la portada no están aquí:

- `src/assets/brand/` — logotipos de Efilogic.
- `src/assets/home/` — fotos de la portada de inicio.

Para sustituirlas, cambia esos archivos manteniendo el mismo nombre.
