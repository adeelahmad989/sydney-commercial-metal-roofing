import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { srcSet, img } from '@/config/images';

interface ClickToPlayVideoProps {
  /** Genuine video embed URL. Component renders nothing while null. */
  src: string | null;
  title: string;
  /** Approved poster image key. */
  poster: (w: number) => string;
  altText: string;
}

/**
 * Click-to-play video. Nothing renders until a genuine video URL is supplied.
 * The iframe loads only after user interaction.
 */
export function ClickToPlayVideo({ src, title, poster, altText }: ClickToPlayVideoProps) {
  const [playing, setPlaying] = useState(false);

  if (!src) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-brand-black">
      {playing ? (
        <>
          <iframe
            src={src}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label={`Stop ${title}`}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center bg-brand-black/80 text-white hover:bg-brand-orange transition-colors"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative block h-full w-full text-left"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={poster(1400)}
            srcSet={srcSet(poster)}
            sizes="(max-width: 768px) 100vw, 800px"
            alt={altText}
            width={1400}
            height={788}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-brand-black/30 transition-colors group-hover:bg-brand-black/50">
            <span className="flex h-16 w-16 items-center justify-center bg-brand-orange text-white transition-transform group-hover:scale-105">
              <Play size={26} aria-hidden="true" fill="currentColor" />
            </span>
          </span>
          <span className="absolute bottom-0 left-0 right-0 bg-brand-black/80 px-6 py-4 text-[15px] font-bold text-white">
            {title}
          </span>
        </button>
      )}
    </div>
  );
}
