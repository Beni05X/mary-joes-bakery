import { AboutSection } from "@/components/sections/about-section";
import { CategoriesSection } from "@/components/sections/categories-section";
import { CustomCakeSection } from "@/components/sections/custom-cake-section";
import { FeaturedSection } from "@/components/sections/featured-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { Hero } from "@/components/sections/hero";
import { QuoteSection } from "@/components/sections/quote-section";

export default function Home() {
  return (
    <main id="contenido">
      <Hero />
      <CategoriesSection />
      <FeaturedSection />
      <CustomCakeSection />
      <AboutSection />
      <GallerySection />
      <QuoteSection />
    </main>
  );
}
