import type { CategoryPreview, HeroSlide, NavItem, ProductPreview } from "@/types/content";
import { business } from "@/data/business";
import { photo } from "@/data/photos";

export const facebookUrl = business.facebookUrl;

export const announcement = {
  message: "Mary Joe's Bakery · San Pedro Garza García, Nuevo León",
  linkLabel: `Llámanos: ${business.phone}`,
  href: business.phoneHref,
};

export const navigation: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Pasteles personalizados", href: "/pasteles-personalizados" },
  { label: "Galería", href: "/galeria" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "Mary Joe's Bakery · Repostería artesanal",
    title: "Momentos que merecen",
    accent: "algo extraordinario.",
    description: "Una invitación a celebrar con sabores, detalles y una presentación hecha para recordar.",
    image: { src: "/images/hero-01.webp", width: 1920, height: 900, alt: "Repostería artesanal de Mary Joe's Bakery sobre mantel rojo" },
  },
  {
    eyebrow: "El arte de celebrar",
    title: "Dulces detalles para",
    accent: "cada ocasión.",
    description: "Explora ideas de repostería para compartir, regalar o convertir un día especial en un recuerdo.",
    image: { src: "/images/hero-02.webp", width: 1920, height: 900, alt: "Cupcakes decorados de Mary Joe's Bakery" },
  },
  {
    eyebrow: "Una pausa deliciosa",
    title: "Pequeños placeres,",
    accent: "grandes recuerdos.",
    description: "Inspírate con una selección visual de pasteles y delicias de inspiración artesanal.",
    image: { src: "/images/hero-03.webp", width: 1920, height: 900, alt: "Postres cubiertos de chocolate de Mary Joe's Bakery" },
  },
];

// Los títulos de categoría son editoriales; confirmar el catálogo comercial con la marca.
export const categories: CategoryPreview[] = [
  { name: "Pasteles", description: "Para compartir y celebrar", image: photo("chocolate-berries", "Pastel de chocolate y frutos rojos") },
  { name: "Cupcakes", description: "Pequeños detalles para disfrutar", image: photo("red-velvet-cupcake", "Cupcake red velvet") },
  { name: "Pies y cheesecakes", description: "Un gusto para cualquier momento", image: photo("cheesecake-frutos-rojos", "Cheesecake de frutos rojos") },
];

export const featured: ProductPreview[] = [
  { name: "Pastel de chocolate y frutos rojos", category: "Pasteles", image: photo("chocolate-berries", "Pastel de chocolate y frutos rojos") },
  { name: "Cheesecake de frutos rojos", category: "Pies y cheesecakes", image: photo("cheesecake-frutos-rojos", "Cheesecake de frutos rojos") },
  { name: "Cupcake red velvet", category: "Cupcakes", image: photo("red-velvet-cupcake", "Cupcake red velvet") },
];

export const gallery = [
  photo("fruit-flower-cake", "Pastel decorado con frutas y flores"),
  photo("brownies-mini-pies", "Surtido de brownies y mini pies"),
  photo("easter-cupcakes", "Cupcakes con decoración de Pascua"),
  photo("heart-birthday-cake", "Pastel de cumpleaños en forma de corazón"),
];
