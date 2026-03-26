import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ChiSono from "@/components/ChiSono";
import Servizi from "@/components/Servizi";
import Galleria from "@/components/Galleria";
import Testimonianze from "@/components/Testimonianze";
import Contatti from "@/components/Contatti";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ChiSono />
      <Servizi />
      <Galleria />
      <Testimonianze />
      <Contatti />
      <Footer />
    </main>
  );
}
