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
- `data/business.ts`: dirección, área de servicio y canales de contacto proporcionados por la marca; horarios pendientes.
- `data/site.ts`: navegación y contenido editorial de inicio.
- `data/image-manifest.json`: referencias normalizadas y dimensiones de las 45 fotos.
- `types/`: contratos del contenido.
- `lib/`: utilidades.
- `public/images/bakery/Nueva carpeta/`: las 45 fotografías JPG del catálogo, tres JPG adicionales para el nuevo carrusel y `logo.jpg`, sin cambios.
- `public/images/bakery/optimized/`: las mismas 45 fotografías WebP con nombres normalizados y proporciones conservadas.
- `public/images/bakery/logo-original.png`: copia del logotipo original con el fondo uniforme retirado, sin alterar el dibujo ni sus proporciones.
- `public/images/hero-01.webp` a `hero-03.webp`: fotografías entregadas para el carrusel principal.
- `scripts/`: preparación reproducible de imágenes, favicon y Open Graph.

Las fichas del catálogo son referencias visuales. Los diseños personalizados no implican disponibilidad inmediata. Los sabores sugeridos provienen de nombres originales de fotografías; la marca debe confirmarlos. Los formularios validan datos y permiten revisarlos, copiarlos o abrir un borrador de correo; no envían ni guardan información.

## Antes de publicar

- Solicitar un archivo vectorial o PNG oficial del logotipo si la marca dispone de él; el encabezado y el favicon actuales parten de `logo.jpg` y pueden ganar nitidez con esa fuente.
- Confirmar nombres comerciales, descripciones, formulación de los dos artículos identificados como «sin azúcar» en los nombres de archivo y disponibilidad.
- Confirmar la historia institucional y los horarios antes de publicarlos. La dirección, el área de servicio, el celular, el correo y Facebook se centralizan en `data/business.ts` a partir de los datos proporcionados.
- Configurar el dominio público antes de publicar para completar URLs absolutas de metadatos sociales.

No se incluyen precios, base de datos, autenticación ni backend.
