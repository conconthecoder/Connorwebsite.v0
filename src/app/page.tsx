import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import OotdStrip from "@/components/OotdStrip";
import Agencies from "@/components/Agencies";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Portfolio />
        <OotdStrip />
        <About />
        <Agencies />
        <Contact />
      </main>
    </>
  );
}
