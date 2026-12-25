'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hero picture with an optional silent loop on top.
 * Phones and visitors who prefer reduced motion keep the still picture and never download the video.
 */
export default function HeroLoop({ image, video, alt }: { image: string; video: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setOn(window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <div className="hero-img-frame hero-loop">
      <img className="hero-img" src={image} alt={alt} width={2400} height={1000} fetchPriority="high" />
      {on && (
        <>
          <video
            ref={ref}
            className="hero-img"
            src={video}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <button type="button" className="hero-loop-btn" onClick={toggle}>
            {playing ? 'Pause' : 'Play'}
            <span className="sr-only"> background animation</span>
          </button>
        </>
      )}
    </div>
  );
}
