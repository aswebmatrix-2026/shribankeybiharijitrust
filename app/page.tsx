import Hero from "@/components/Hero";
import About from "@/components/About";
import Mission from "@/components/Mission";
import Seva from "@/components/Seva";
import Donation from "@/components/Donation";
import Gallery from "@/components/Gallery";
import Darshan from "@/components/Darshan";
import SevaCards from "@/components/SevaCards";
import Events from "@/components/Events";
import FinalCTA from "@/components/FinalCTA";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Mission />
      <SevaCards />
      <Seva />
      <Donation />
      <Darshan />
      <Gallery />
      <Events />
      <FinalCTA />
    </main>
  );
}
