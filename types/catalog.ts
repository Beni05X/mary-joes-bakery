import type { BakeryImage } from "@/types/content";

export type CategoryId = "classic-cakes" | "custom-cakes" | "cupcakes" | "pies-cheesecakes" | "brownies-cookies" | "individual-desserts" | "sugar-free";

export interface CatalogCategory {
  id: CategoryId;
  label: string;
  description: string;
}

export interface BakeryProduct {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  image: BakeryImage;
  additionalImages: BakeryImage[];
  description: string;
  flavor: {
    label: string;
    source: "filename" | "visual" | "unconfirmed";
  };
  featured: boolean;
  kind: "catalog-reference" | "custom-design";
}
