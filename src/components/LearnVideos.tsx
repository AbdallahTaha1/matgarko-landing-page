import { useState, type MouseEvent } from "react";
import { Play } from "lucide-react";
import type { LearnVideo } from "@/data/learnVideos";

const length = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * A guide's videos, upright as they were filmed. Each is a picture until it is pressed: YouTube's
 * player is heavy, so it loads only for the one somebody asked to watch. Without script the picture
 * is a link to the video.
 */
export function LearnVideos({ videos }: { videos: LearnVideo[] }) {
  const [playing, setPlaying] = useState<string | null>(null);
  if (!videos.length) return null;

  const play = (event: MouseEvent, id: string) => {
    // A new tab or window was asked for: the link does that.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setPlaying(id);
  };

  return (
    <section aria-labelledby="learn-videos" className="mb-8">
      <h2 id="learn-videos" className="mb-4 text-lg font-black text-gray-950 font-heading">
        {videos.length > 1 ? "شاهد الشرح فيديو" : "شاهد الشرح في دقيقة"}
      </h2>
      <div className="flex flex-wrap items-start justify-center gap-4 sm:justify-start">
        {videos.map((video) => (
          <figure key={video.id} className={playing === video.id ? "w-full max-w-[320px]" : "w-[150px] sm:w-[180px]"}>
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-gray-200 bg-gray-950">
              {playing === video.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
                  title={video.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <a
                  href={`https://www.youtube.com/shorts/${video.id}`}
                  target="_blank"
                  rel="noopener"
                  onClick={(event) => play(event, video.id)}
                  aria-label={`تشغيل الفيديو: ${video.title}`}
                  className="group block h-full w-full"
                >
                  <img src={video.poster} alt="" width={540} height={960} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-white transition-colors group-hover:bg-emerald-600">
                      <Play className="h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="num absolute bottom-2 left-2 rounded-md bg-black/70 px-1.5 py-0.5 text-xs font-bold text-white" dir="ltr">
                    {length(video.seconds)}
                  </span>
                </a>
              )}
            </div>
            <figcaption className="mt-2 text-sm font-bold leading-6 text-gray-800">{video.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
