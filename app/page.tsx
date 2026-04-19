import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProductsBento } from "@/components/sections/ProductsBento";
import { Story } from "@/components/sections/Story";

export default function Home() {
  return (
    <>
      <main className="flex min-h-screen flex-col">
        <Hero />
        <ProductsBento />
        <Story />
      </main>
      <Footer />
    </>
  );
}
