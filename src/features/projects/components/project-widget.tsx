"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink, Terminal, Github } from "lucide-react";
import { ProjectImage } from "@/features/projects/types/project.types";

export interface ProjectWidgetProps {
  title: string;
  description: string;
  technologies: string[];
  images?: ProjectImage[];
  liveUrl?: string;
  githubUrl?: string;
  category?: string;
}

export default function ProjectWidget({
  title,
  description,
  technologies,
  images = [],
  liveUrl,
  githubUrl,
  category,
}: ProjectWidgetProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const hasImages = images && images.length > 0;

  useEffect(() => {
    if (!hasImages || images.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images, hasImages, isPaused]);

  const goToNextImage = () => {
    if (!hasImages) return;
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPreviousImage = () => {
    if (!hasImages) return;
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  return (
    <Card className="canopy-glass canopy-bento-card rounded-2xl border border-emerald-500/20 shadow-md transition-all flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Terminal Chrome Header Bar */}
        <div className="px-5 py-2.5 bg-emerald-950/20 dark:bg-emerald-900/10 border-b border-emerald-500/15 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
            </div>
            <span className="text-muted-foreground ml-2 hidden sm:inline-block">SYS_PROJ</span>
          </div>

          <div className="flex items-center gap-2">
            {category && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[10px] uppercase font-semibold">
                {category}
              </span>
            )}
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400">
              DEPLOYED
            </span>
          </div>
        </div>

        {/* Card Header & Title */}
        <CardHeader className="p-5 pb-3">
          <CardTitle className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="truncate">{title}</span>
          </CardTitle>
          <CardDescription className="text-muted-foreground mt-2 line-clamp-3 text-xs sm:text-sm leading-relaxed">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-5 pt-0 space-y-4">
          {hasImages ? (
            <div
              className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-background/90 border border-emerald-500/15 flex items-center justify-center group/carousel"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              tabIndex={0}
              aria-label={`${title} image gallery`}
            >
              {images.map((image, index) => (
                <Image
                  key={index}
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "contain" }}
                  className={`transition-opacity duration-500 ease-in-out p-2 ${
                    index === currentImageIndex
                      ? "opacity-100"
                      : "opacity-0 absolute pointer-events-none"
                  }`}
                />
              ))}

              {images.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white rounded-full h-9 w-9 flex items-center justify-center z-10 transition-transform active:scale-95 cursor-pointer"
                    onClick={goToPreviousImage}
                    aria-label="Previous project image"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white rounded-full h-9 w-9 flex items-center justify-center z-10 transition-transform active:scale-95 cursor-pointer"
                    onClick={goToNextImage}
                    aria-label="Next project image"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>

                  <div className="absolute bottom-2.5 flex space-x-1.5 z-10">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`block h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          index === currentImageIndex
                            ? "bg-emerald-400 w-5"
                            : "bg-white/40 w-2 hover:bg-white/70"
                        }`}
                        onClick={() => setCurrentImageIndex(index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="relative w-full h-28 rounded-xl bg-emerald-950/10 border border-dashed border-emerald-500/20 flex flex-col items-center justify-center text-muted-foreground space-y-1">
              <Terminal className="w-5 h-5 text-emerald-500" />
              <span className="text-xs font-mono">Algorithmic Script / Headless Service</span>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {technologies.map((tech, index) => (
              <Badge
                key={index}
                className="bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 text-xs px-2.5 py-0.5 font-mono"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      {/* Action Footer */}
      <div className="px-5 pb-5 pt-3 flex flex-wrap gap-3 border-t border-emerald-500/10 mt-auto">
        {liveUrl && (
          <Button
            asChild
            size="sm"
            className="group bg-emerald-600 hover:bg-emerald-700 text-white font-medium cursor-pointer shadow-sm"
          >
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1.5 h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              Live Demo
            </a>
          </Button>
        )}
        {githubUrl && (
          <Button
            variant="outline"
            asChild
            size="sm"
            className="group bg-transparent border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/5 text-foreground cursor-pointer"
          >
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-1.5 h-3.5 w-3.5 text-foreground group-hover:text-emerald-500 transition-colors" />
              GitHub Repo
            </a>
          </Button>
        )}
      </div>
    </Card>
  );
}
