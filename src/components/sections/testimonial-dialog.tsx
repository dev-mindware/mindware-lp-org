"use client";

import { useEffect, useRef, useCallback } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Testimonial } from "@/data/testimonials";
import { ExternalLink } from "lucide-react";

interface TestimonialDialogProps {
  selectedTestimonial: Testimonial | null;
  onOpenChange: (open: boolean) => void;
}

export default function TestimonialDialog({
  selectedTestimonial,
  onOpenChange,
}: TestimonialDialogProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const video = selectedTestimonial?.video;
  const isEmbed = Boolean(video?.type === "iframe");

  // Garante a interrupção imediata do áudio e vídeo e limpeza de recursos
  const stopPlayback = useCallback(() => {
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
        videoRef.current.removeAttribute("src");
        videoRef.current.load();
      } catch (err) {
        console.error("Erro ao interromper vídeo:", err);
      }
    }
    if (iframeRef.current) {
      try {
        iframeRef.current.src = "about:blank";
      } catch (err) {
        console.error("Erro ao limpar iframe:", err);
      }
    }
  }, []);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        stopPlayback();
      }
      onOpenChange(open);
    },
    [onOpenChange, stopPlayback]
  );

  // Parar áudio/vídeo imediatamente ao desmontar o componente
  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, [stopPlayback]);

  return (
    <Dialog open={!!selectedTestimonial} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background border-border/50">
        <div className="flex flex-col">
          <div className="aspect-video relative bg-black flex items-center justify-center">
            {selectedTestimonial && video &&
              (isEmbed ? (
                <iframe
                  ref={iframeRef}
                  src={video.src}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  title={`Vídeo de ${selectedTestimonial.name}`}
                />
              ) : (
                <video
                  ref={videoRef}
                  src={video.src}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  playsInline
                />
              ))}
          </div>
          <div className="p-8">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                <Avatar className="h-10 w-10 ring-2 ring-primary/10">
                  <AvatarImage
                    src={selectedTestimonial?.avatar}
                    alt={selectedTestimonial?.name}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {selectedTestimonial?.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start">
                  <span>{selectedTestimonial?.name}</span>
                  <span className="text-xs text-primary font-medium uppercase tracking-wide">
                    {selectedTestimonial?.role}
                  </span>
                </div>
                {selectedTestimonial?.video?.externalUrl && (
                  <a
                    href={selectedTestimonial.video.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1 rounded-md border border-border/40 hover:bg-muted/40"
                  >
                    <span>Google Drive</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </DialogTitle>
            </DialogHeader>
            <DialogDescription className="text-lg text-muted-foreground mt-4 leading-relaxed italic">
              &quot;
              {selectedTestimonial?.video?.description ||
                selectedTestimonial?.content}
              &quot;
            </DialogDescription>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
