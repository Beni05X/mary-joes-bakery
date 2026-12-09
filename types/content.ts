export interface NavItem {
  label: string;
  href: string;
}

export interface BakeryImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface HeroSlide {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  image: BakeryImage;
}

export interface ProductPreview {
  name: string;
  category: string;
  image: BakeryImage;
}

export interface CategoryPreview {
  name: string;
  description: string;
  image: BakeryImage;
}
