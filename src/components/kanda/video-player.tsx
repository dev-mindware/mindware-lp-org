"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { formatTime, videoFile, videoPath, videoPoster, type KandaVideo } from "@/data/kanda/videos";

/** Leitor com capítulos. `?t=34` abre o vídeo nesse segundo (ligações dos momentos-chave do Google). */
export function VideoPlayer({ video }: { video: KandaVideo }) {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const start = Number(new URLSearchParams(window.location.search).get("t"));
    if (player.current && start > 0 && start < video.duration) player.current.currentTime = start;
  }, [video.duration]);

  const goTo = (event: MouseEvent, start: number) => {
    if (!player.current || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    player.current.currentTime = start;
    void player.current.play().catch(() => {});
    player.current.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  return (
    <>
      <video
        ref={player}
        controls
        playsInline
        preload="metadata"
        poster={videoPoster(video.slug)}
        width={1920}
        height={1080}
        aria-label={video.title}
        className="aspect-video h-auto w-full border border-white/10 bg-black"
      >
        <source src={videoFile(video.slug)} type="video/mp4" />
      </video>

      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/75">{video.intro}</p>

      <h2 className="mt-12 text-2xl font-black tracking-tight">Neste vídeo</h2>
      <ol className="mt-5 divide-y divide-white/10 border-y border-white/10">
        {video.chapters.map((chapter) => (
          <li key={chapter.start}>
            <a
              href={`${videoPath(video.slug)}?t=${chapter.start}`}
              onClick={(event) => goTo(event, chapter.start)}
              className="group grid grid-cols-[3.5rem_1fr] gap-x-3 py-4 transition-colors hover:bg-white/[0.04]"
            >
              <span className="font-bold text-[#b57bff] tabular-nums">{formatTime(chapter.start)}</span>
              <span>
                <span className="block font-bold group-hover:text-[#d9c2ff]">{chapter.title}</span>
                <span className="mt-1 block text-white/65">{chapter.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}
