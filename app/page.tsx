import { Nav } from "@/components/Nav";
import { SceneMount } from "@/components/scene/SceneMount";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { HowIWork } from "@/components/sections/HowIWork";
import { Work } from "@/components/sections/Work";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <SceneMount />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Work />
        <HowIWork />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
