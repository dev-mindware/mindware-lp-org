import Image from "next/image";
import Link from "next/link";
import { KANDA_VIDEOS, formatTime, videoPath, videoPoster } from "@/data/kanda/videos";
import { cn } from "@/lib/utils";

/** Ligações para as páginas dos vídeos do Kanda. `except` esconde o vídeo da própria página. */
export function VideoLinks({ title, except }: { title: string; except?: string }) {
  const videos = KANDA_VIDEOS.filter((video) => video.slug !== except);
  return (
    <section className="bg-[#0d0d0d] px-5 py-20 text-white sm:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
        <ul className={cn("mt-8 grid gap-6 sm:grid-cols-2", videos.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
          {videos.map((video) => (
            <li key={video.slug}>
              <Link href={videoPath(video.slug)} className="group block">
                <span className="relative block aspect-video overflow-hidden border border-white/10 transition-colors group-hover:border-[#9956f6]">
                  <Image
                    src={videoPoster(video.slug)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute right-2 bottom-2 bg-black/80 px-2 py-0.5 text-xs font-bold tabular-nums">
                    {formatTime(video.duration)}
                  </span>
                </span>
                <span className="mt-3 block font-bold group-hover:text-[#d9c2ff]">{video.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
