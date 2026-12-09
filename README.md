# Mary Joe's Bakery

Sitio frontend en Next.js App Router, TypeScript, Tailwind CSS y Motion. Incluye inicio, catálogo, detalle de producto, pasteles personalizados, galería, nosotros, contacto y página 404. No utiliza backend ni base de datos.

## Desarrollo local

```bash
npm install
npm run dev
```

Verificaciones: `npx next typegen`, `npx tsc --noEmit`, `npx eslint .` y `npm run build`.

## Organización

- `app/`: rutas, layout, metadatos y estilos globales.
- `components/layout/`: navegación y pie de página.
- `components/sections/`: secciones de inicio y experiencias interactivas de las páginas.
- `components/ui/`: piezas reutilizables, visor de fotografías y animación de entrada.
- `data/catalog.ts`: 45 referencias fotográficas tipadas, categorías y productos relacionados.
- `data/business.ts`: canales de contacto confirmados y campos pendientes.
- `data/site.ts`: navegación y contenido editorial de inicio.
- `data/image-manifest.json`: referencias normalizadas y dimensiones de las 45 fotos.
- `types/`: contratos del contenido.
- `lib/`: utilidades.
- `public/images/bakery/Nueva carpeta/`: las 45 fotografías JPG originales y `logo.jpg`, sin cambios.
- `public/images/bakery/optimized/`: las mismas 45 fotografías WebP con nombres normalizados y proporciones conservadas.
- `public/images/bakery/logo-original.png`: copia del logotipo original con el fondo uniforme retirado, sin alterar el dibujo ni sus proporciones.
- `scripts/`: preparación reproducible de imágenes, favicon y Open Graph.

Las fichas del catálogo son referencias visuales. Los diseños personalizados no implican disponibilidad inmediata. Los formularios validan datos y permiten revisarlos/copiar el resumen localmente; no envían ni guardan información.

## Antes de publicar

- Solicitar un archivo vectorial o PNG oficial del logotipo si la marca dispone de él; el encabezado y el favicon actuales parten de `logo.jpg` y pueden ganar nitidez con esa fuente.
- Confirmar nombres comerciales, descripciones, formulación de los dos artículos identificados como «sin azúcar» en los nombres de archivo y disponibilidad.
- Confirmar la historia institucional, teléfono, correo, dirección y horarios antes de publicarlos. El único canal externo confirmado es la página oficial de Facebook.
- Configurar el dominio público antes de publicar para completar URLs absolutas de metadatos sociales.

No se incluyen precios, base de datos, autenticación ni backend.
