import { Navigation } from "@/components/layout/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Fieldwork } from "@/components/sections/fieldwork";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Writing } from "@/components/sections/writing";
import { RevealObserver } from "@/components/ui/reveal-observer";

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main" tabIndex={-1}>
      <Hero />
      <Fieldwork />
      <Writing />
      <Skills />
      <Education />
      <Contact />
    </main>
    <SiteFooter />
    <RevealObserver />
  </>;
}
