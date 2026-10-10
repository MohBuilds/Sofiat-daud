import { Navigation } from "@/components/layout/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Fieldwork } from "@/components/sections/fieldwork";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Writing } from "@/components/sections/writing";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { getCvFiles } from "@/lib/cv-files";

export default function Home() {
  const cvs = getCvFiles();
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation cvs={cvs} />
    <main id="main" tabIndex={-1}>
      <Hero cvs={cvs} />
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
