"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";

/** Shows the clean poster with one play button; native controls appear only once the clip is playing, so they never cover the reel's own text. */
export function Clip({ src, poster, label, describedBy }: { src: string; poster: string; label: string; describedBy: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const start = () => { setStarted(true); video.current?.play(); video.current?.focus(); };
  return <div className="clip-player">
    <video ref={video} controls={started} playsInline preload="none" poster={poster} aria-label={label} aria-describedby={describedBy}>
      <source src={src} type="video/mp4" />
      <a href={src}>Download the clip</a>
    </video>
    {!started && <button type="button" className="clip-play" onClick={start}><Play size={20} fill="currentColor" aria-hidden="true" /><span>Play clip</span></button>}
  </div>;
}
