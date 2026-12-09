import imageManifest from "@/data/image-manifest.json";
import type { BakeryImage } from "@/types/content";
import type { BakeryProduct, CatalogCategory, CategoryId } from "@/types/catalog";

export const catalogCategories: CatalogCategory[] = [
  { id: "classic-cakes", label: "Pasteles clásicos", description: "Pasteles y combinaciones fotografiados por la marca." },
  { id: "custom-cakes", label: "Pasteles personalizados", description: "Diseños de referencia para celebraciones y eventos." },
  { id: "cupcakes", label: "Cupcakes", description: "Pequeñas piezas para celebraciones y antojos." },
  { id: "pies-cheesecakes", label: "Pies y cheesecakes", description: "Una selección visual de pies y cheesecakes." },
  { id: "brownies-cookies", label: "Brownies y cookies", description: "Formatos para compartir o disfrutar individualmente." },
  { id: "individual-desserts", label: "Postres individuales", description: "Ideas dulces en formato individual." },
  { id: "sugar-free", label: "Sin azúcar", description: "Identificación tomada de los nombres de archivo; formulación pendiente de confirmar." },
];

type Entry = readonly [id: string, name: string, category: CategoryId, kind?: "custom-design"];

// Los nombres son descriptivos y provisionales; proceden de los archivos y de lo visible en las fotos.
const entries: Entry[] = [
  ["apple-pie", "Apple pie", "pies-cheesecakes"],
  ["baby-shower-cake", "Pastel de baby shower", "custom-cakes", "custom-design"],
  ["big-cookie-flowers", "Cookie floral para celebración", "brownies-cookies", "custom-design"],
  ["big-cookie", "Cookie de cumpleaños", "brownies-cookies", "custom-design"],
  ["birthday-cake-blue", "Pastel de cumpleaños azul", "custom-cakes", "custom-design"],
  ["birthday-cake-chispas", "Pastel de cumpleaños con chispas", "custom-cakes", "custom-design"],
  ["birthday-cake-dulce-leche", "Pastel de cumpleaños en tonos lila", "custom-cakes", "custom-design"],
  ["birthday-cake-flowers", "Pastel con flores", "custom-cakes", "custom-design"],
  ["birthday-cake-green", "Pastel de cumpleaños verde", "custom-cakes", "custom-design"],
  ["birthday-cake-monos", "Pastel con moños", "custom-cakes", "custom-design"],
  ["birthday-cake-music", "Pastel con temática musical", "custom-cakes", "custom-design"],
  ["birthday-cake-perrito", "Pastel con diseño de perrito", "custom-cakes", "custom-design"],
  ["birthday-cake-pink-brillos", "Pastel de cumpleaños rosa", "custom-cakes", "custom-design"],
  ["birthday-cake", "Pastel con gran moño rosa", "custom-cakes", "custom-design"],
  ["browni-almendra", "Brownies con almendra", "brownies-cookies"],
  ["brownie-con-berries", "Brownie con frutos rojos", "brownies-cookies"],
  ["brownies-mini-pies", "Brownies y mini pies", "brownies-cookies"],
  ["cake-for-4", "Pastel temático de cumpleaños", "custom-cakes", "custom-design"],
  ["cake-herseys", "Pastel de chocolate", "classic-cakes"],
  ["cake-oreo", "Pastel con galletas de chocolate", "classic-cakes"],
  ["cheesecake-de-tortuga", "Cheesecakes de chocolate y nuez", "pies-cheesecakes"],
  ["cheesecake-frutos-rojos", "Cheesecake de frutos rojos", "pies-cheesecakes"],
  ["chocolate-berries", "Pastel de chocolate y frutos rojos", "classic-cakes"],
  ["cookies-cream-oreo", "Cupcake de galleta y crema", "cupcakes"],
  ["cookies-bombom-chocolate", "Cookies de chocolate", "brownies-cookies"],
  ["cookies-m", "Cookies con chocolate de colores", "brownies-cookies"],
  ["cupcakes-de-primera-comunion", "Cupcakes de primera comunión", "cupcakes", "custom-design"],
  ["cupcakes", "Cupcake de chocolate", "cupcakes"],
  ["doggy-cupcakes", "Cupcakes con diseño de perrito", "cupcakes", "custom-design"],
  ["easter-cupcakes", "Cupcakes de Pascua", "cupcakes", "custom-design"],
  ["engaged-cake", "Pastel de compromiso", "custom-cakes", "custom-design"],
  ["fruit-flower-cake", "Pastel con frutas y flores", "custom-cakes", "custom-design"],
  ["heart-birthday-cake", "Pastel de cumpleaños en forma de corazón", "custom-cakes", "custom-design"],
  ["key-lime-pie-individual", "Key lime pie individual", "individual-desserts"],
  ["key-lime-pie", "Key lime pie", "pies-cheesecakes"],
  ["mother-s-day-cake", "Pastel del Día de las Madres", "custom-cakes", "custom-design"],
  ["primera-comunion", "Pastel de primera comunión", "custom-cakes", "custom-design"],
  ["pumpkin-pie", "Pumpkin pie", "pies-cheesecakes"],
  ["rainbow-cake", "Pastel de cumpleaños rosa", "custom-cakes", "custom-design"],
  ["red-velvet-cupcake", "Cupcake red velvet", "cupcakes"],
  ["sleeping-beauty-cake", "Pastel de princesa", "custom-cakes", "custom-design"],
  ["strawberry-cream-brownie", "Brownie de fresa y crema", "brownies-cookies"],
  ["sugar-free-berries-cream", "Pastel de frutos rojos", "sugar-free"],
  ["sugar-free-berrys-cupcakes", "Cupcakes con frutos rojos", "sugar-free"],
  ["vasito-de-mango", "Postre individual de mango", "individual-desserts"],
];

const photos = new Map(imageManifest.map((photo) => [photo.id, photo]));
const featuredIds = new Set(["chocolate-berries", "cheesecake-frutos-rojos", "cake-oreo", "fruit-flower-cake", "red-velvet-cupcake", "brownie-con-berries"]);

// Sugerencias deducidas de los nombres originales, no de la cobertura ni de la decoración.
const flavorsFromFilenames: Record<string, string> = {
  "apple-pie": "Manzana",
  "birthday-cake-dulce-leche": "Dulce de leche",
  "browni-almendra": "Chocolate y almendra",
  "brownie-con-berries": "Chocolate y frutos rojos",
  "cake-herseys": "Chocolate",
  "cake-oreo": "Galleta Oreo",
  "cheesecake-frutos-rojos": "Frutos rojos",
  "chocolate-berries": "Chocolate y frutos rojos",
  "cookies-cream-oreo": "Galleta Oreo",
  "cookies-bombom-chocolate": "Chocolate",
  "key-lime-pie-individual": "Lima o limón",
  "key-lime-pie": "Lima o limón",
  "pumpkin-pie": "Calabaza",
  "red-velvet-cupcake": "Red Velvet",
  "strawberry-cream-brownie": "Fresa y crema",
  "sugar-free-berries-cream": "Frutos rojos",
  "sugar-free-berrys-cupcakes": "Frutos rojos",
  "vasito-de-mango": "Mango",
};

export const products: BakeryProduct[] = entries.map(([id, name, category, customKind]) => {
  const photo = photos.get(id);
  if (!photo) throw new Error(`Falta la fotografía ${id}`);
  const image: BakeryImage = { src: photo.src, width: photo.width, height: photo.height, alt: `Fotografía de ${name.toLowerCase()} de Mary Joe's Bakery` };
  const kind = customKind ?? "catalog-reference";
  return {
    id,
    slug: id,
    name,
    category,
    image,
    additionalImages: [],
    description: kind === "custom-design"
      ? `Este diseño de ${name.toLowerCase()} es una referencia visual de un trabajo de Mary Joe's Bakery. Consulta una propuesta adaptada a tu celebración.`
      : `Fotografía de ${name.toLowerCase()} de Mary Joe's Bakery. Consulta sus características y disponibilidad directamente con la marca.`,
    flavor: flavorsFromFilenames[id]
      ? { label: flavorsFromFilenames[id], source: "filename" }
      : { label: "Consultar sabores disponibles", source: "unconfirmed" },
    featured: featuredIds.has(id),
    kind,
  };
});

if (products.length !== imageManifest.length || new Set(products.map(product => product.slug)).size !== products.length) {
  throw new Error("El catálogo debe cubrir las 45 fotografías con slugs únicos.");
}

export const galleryPhotos = products.map((product) => ({ ...product.image, id: product.id, category: product.category, title: product.name }));

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategoryLabel(id: CategoryId) {
  return catalogCategories.find((category) => category.id === id)?.label ?? id;
}

export function getRelatedProducts(product: BakeryProduct, limit = 3) {
  return products.filter((candidate) => candidate.id !== product.id && candidate.category === product.category).slice(0, limit);
}
