import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BrandWall from "@/components/BrandWall";
import Why from "@/components/Why";
import Services from "@/components/Services";
import Storefront from "@/components/Storefront";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-paper">
      <Nav />
      <Hero />
      <BrandWall />
      <Why />
      <Services />
      <Storefront />
      <Reviews />
      <Visit />
      <Footer />
    </main>
  );
}
