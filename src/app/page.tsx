import { Hero } from "@/components/Hero";
import { ProductCatalog } from "@/components/ProductCatalog";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col">
      <Header />
      <Hero />
      <ProductCatalog />
      <CartDrawer />
      
      <footer className="py-12 border-t border-white/10 text-center text-foreground-muted font-inter text-sm">
        <p>&copy; {new Date().getFullYear()} GYMCORE Supplements. All rights reserved.</p>
      </footer>
    </main>
  );
}
