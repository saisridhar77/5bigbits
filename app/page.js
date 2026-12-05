import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Work from "@/components/Work";
import { Process, About, Contact } from "@/components/Rest";

export default function Home() {
  return (
    <main>
      <Effects />
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Process />
      <About />
      <Contact />
    </main>
  );
}
