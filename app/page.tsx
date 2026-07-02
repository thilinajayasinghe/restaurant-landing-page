import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Reviews from "@/components/Reviews";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import EmberParticlesWrapper from "@/components/EmberParticlesWrapper";

export default function Home() {
  return (
    <>
      <EmberParticlesWrapper />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Menu />
        <Reviews />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
