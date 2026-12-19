import { useRef, useState } from 'react';
import { HiPlay } from 'react-icons/hi';
import { cn } from '../../lib/utils';

/**
 * StepVideo — a road-map step's video (data: step.video in data/roadmap.js).
 * Shows the poster with a Play button; nothing downloads until Play.
 * Starting it pauses any other video on the page.
 */
export function StepVideo({ video, className }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  function play() {
    const v = videoRef.current;
    if (!v) return;
    document.querySelectorAll('video').forEach((el) => el !== v && el.pause());
    setStarted(true);
    v.play().catch(() => {});
  }

  return (
    <figure className={cn('w-full', className)}>
      <div
        className="relative overflow-hidden rounded-2xl bg-deep shadow-[0_25px_60px_-25px_rgba(0,0,0,0.6)] ring-1 ring-volta-gold/40"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          width={video.width}
          height={video.height}
          preload="none"
          playsInline
          controls={started}
          className="absolute inset-0 h-full w-full object-cover"
          aria-label={video.title}
        />
        {!started && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-deep/75 via-deep/5 to-transparent focus-visible:outline-none"
            aria-label={`Play ${video.title}`}
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-volta-gold text-deep shadow-[0_10px_30px_-6px_rgba(244,180,0,0.8)] ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-white sm:h-16 sm:w-16">
              <HiPlay size={28} className="translate-x-0.5" aria-hidden />
            </span>
            {video.label && (
              <span className="absolute inset-x-0 bottom-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-paper sm:bottom-4 sm:text-xs">
                {video.label}
              </span>
            )}
          </button>
        )}
      </div>
    </figure>
  );
}
