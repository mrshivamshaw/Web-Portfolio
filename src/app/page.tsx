import { Hero } from "@/components/sections/hero";
import { TerminalStrip } from "@/components/terminal-strip";
import { Marquee } from "@/components/sections/marquee";
import { Work } from "@/components/sections/work";
import { Experience } from "@/components/sections/experience";
import { Freelance } from "@/components/sections/freelance";
import { Writing } from "@/components/sections/writing";
import { About } from "@/components/sections/about";
import { LiveStats } from "@/components/sections/live-stats";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TerminalStrip />
      <Marquee />
      <Work />
      <Experience />
      <Freelance />
      <Writing />
      <About />
      <LiveStats />
      <Contact />
    </>
  );
}
