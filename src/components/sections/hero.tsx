import type { CvFile } from "@/content/site";
import { ActionLink } from "@/components/ui/action-link";
import { Adire } from "@/components/ui/adire";
import { CvMenu } from "@/components/ui/cv-menu";

export function Hero({ cvs }: { cvs: CvFile[] }) {
  return <section id="top" className="hero" data-field="indigo" aria-labelledby="hero-name">
    <Adire cols={16} rows={9} className="hero-adire" />
    <div className="hero-inner">
      <div className="hero-copy">
        <h1 id="hero-name" className="hero-name"><span className="line"><span>Sofiat</span></span><span className="line"><span>Daud</span></span></h1>
        <p className="hero-role">Public health researcher <span aria-hidden="true">·</span> MPH student at Keele University</p>
        <p className="hero-line">I listen to communities in London and Nigeria, and turn what they tell me into research and culturally tailored health education.</p>
        <div className="actions">
          <ActionLink href="#fieldwork" variant="solid">See the fieldwork</ActionLink>
          <CvMenu files={cvs} label="Download CV" variant="hero" placement="up" />
        </div>
      </div>
    </div>
  </section>;
}
