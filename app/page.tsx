import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProductsBento } from "@/components/sections/ProductsBento";
import { Stats } from "@/components/sections/Stats";
import { Story } from "@/components/sections/Story";

export default function Home() {
  return (
    <>
      <main className="flex min-h-screen flex-col">
        <Hero />
        <Stats />
        <ProductsBento />
        <Story />
      </main>
      <Footer />
    </>
  );
}
