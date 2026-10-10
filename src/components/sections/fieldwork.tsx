import Image from "next/image";
import { chapters, type Chapter, type ChapterPhoto } from "@/content/fieldwork";
import { Clip } from "@/components/ui/clip";
import { Coded } from "@/components/ui/coded";
import { formatPeriod } from "@/lib/dates";
import { Timeline } from "./timeline";

function Opener() {
  return <div className="split opener">
    <figure className="col-main" data-reveal>
      <div className="opener-frame"><Image src="/photos/speaking.jpg" alt="Sofiat, centre, speaking into a microphone beside two colleagues at an outdoor community event" fill sizes="(max-width: 860px) 100vw, 856px" /></div>
      <figcaption>Speaking at a Healthwatch Greenwich community event in London (centre).</figcaption>
    </figure>
  </div>;
}

function ChapterMedia({ chapter }: { chapter: Chapter }) {
  return <>{chapter.photos?.map(photo => <ChapterPhotoFigure key={photo.src} photo={photo} />)}</>;
}

function ChapterPhotoFigure({ photo }: { photo: ChapterPhoto }) {
  const { src, alt, caption, width, height, position } = photo;
  return <figure className="chapter-photo" data-reveal>
    <div className="chapter-photo-frame" style={{ aspectRatio: `${width} / ${height}` }}><Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 856px" style={{ objectPosition: position }} /></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function ChapterPoints({ chapter }: { chapter: Chapter }) {
  return <ul className="chapter-points">{chapter.points.map(point => <li key={point}><Coded text={point} /></li>)}</ul>;
}

function ChapterClip() {
  return <figure className="clip">
    <Clip src="/photos/hpv-outreach.mp4" poster="/photos/hpv-outreach-poster.jpg" label="HPV street-outreach clip" describedBy="clip-note" />
    <figcaption id="clip-note">Street outreach clip from Healthwatch Greenwich’s Instagram. The spoken audio isn’t captioned.</figcaption>
  </figure>;
}

function ChapterEntry({ chapter }: { chapter: Chapter }) {
  return <article id={`role-${chapter.id}`} className={`split chapter chapter-${chapter.id}`} aria-labelledby={`${chapter.id}-line`}>
    <div className="chapter-meta"><p className="chapter-role">{chapter.role}</p><p>{chapter.organisation}</p><p className="chapter-when">{formatPeriod(chapter.start, chapter.end)} · {chapter.place}</p></div>
    <div className="col-main">
      <h3 id={`${chapter.id}-line`}>{chapter.line}</h3>
      {chapter.id === "healthwatch"
        ? <div className="chapter-with-clip"><ChapterPoints chapter={chapter} /><ChapterClip /></div>
        : <ChapterPoints chapter={chapter} />}
      <ChapterMedia chapter={chapter} />
    </div>
  </article>;
}

export function Fieldwork() {
  return <section id="fieldwork" className="fieldwork" aria-labelledby="fieldwork-heading">
    <div className="split fieldwork-head">
      <h2 id="fieldwork-heading" className="section-title col-rail">Fieldwork</h2>
      <p className="section-lede col-main">Community research, health education and support across London and Nigeria.</p>
    </div>
    <Opener />
    <Timeline />
    {chapters.map(c => <ChapterEntry key={c.id} chapter={c} />)}
  </section>;
}
