"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SQRT_5000 = Math.sqrt(5000);

type StaggerTestimonialsProps = {
  items: StaggerProjectItem[];
  className?: string;
};

export type StaggerProjectItem = {
  title: string;
  description: string;
  role: string;
  skills: string[];
  href: string;
};

type ProjectCardProps = {
  position: number;
  project: StaggerProjectItem;
  handleMove: (steps: number) => void;
  cardSize: number;
};

function ProjectCard({ position, project, handleMove, cardSize }: ProjectCardProps) {
  const isCenter = position === 0;

  return (
    <article
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 flex cursor-pointer flex-col border-2 p-4 transition-all duration-500 ease-in-out sm:p-6",
        isCenter
          ? "z-10 border-indigo-400/60 bg-[#1e2b4f] text-zinc-100"
          : "z-0 border-white/10 bg-[#0d1325] text-zinc-300 hover:border-white/30",
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath:
          "polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)",
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 4px hsl(var(--border))" : "none",
      }}
    >
      <span
        className="pointer-events-none absolute block origin-top-right rotate-45 bg-white/15"
        style={{
          right: -2,
          top: cardSize < 300 ? 40 : 48,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <div className="relative z-[1] flex min-h-0 flex-1 flex-col overflow-hidden">
        <p className="shrink-0 text-[10px] uppercase tracking-[0.24em] text-zinc-400 sm:text-[11px]">
          {project.role}
        </p>
        <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug sm:mt-3 sm:text-lg sm:leading-snug md:text-xl">
          {project.title}
        </h3>
        <p
          className={cn(
            "mt-2 min-h-0 flex-1 overflow-hidden text-sm leading-relaxed text-zinc-300 sm:mt-3",
            cardSize < 300 ? "line-clamp-2" : "line-clamp-3 sm:line-clamp-4",
          )}
        >
          {project.description}
        </p>
        <div className="mt-2 shrink-0 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
          {project.skills.slice(0, cardSize < 300 ? 2 : 3).map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-200 sm:px-2 sm:text-[11px]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
      <Link
        href={project.href}
        onClick={(event) => event.stopPropagation()}
        className="relative z-[2] mt-2 shrink-0 text-sm font-semibold leading-tight text-indigo-200 hover:text-white sm:mt-3"
      >
        View project →
      </Link>
    </article>
  );
}

export function StaggerTestimonials({ items, className }: StaggerTestimonialsProps) {
  const [cardSize, setCardSize] = useState(365);
  const [projects, setProjects] = useState(() => [...items]);

  const handleMove = (steps: number) => {
    if (!steps) return;
    const next = [...projects];

    if (steps > 0) {
      for (let i = 0; i < steps; i += 1) {
        const item = next.shift();
        if (!item) break;
        next.push(item);
      }
    } else {
      for (let i = 0; i < Math.abs(steps); i += 1) {
        const item = next.pop();
        if (!item) break;
        next.unshift(item);
      }
    }

    setProjects(next);
  };

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w >= 640) setCardSize(365);
      else if (w >= 380) setCardSize(290);
      else setCardSize(Math.min(260, w - 48));
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className={cn("relative w-full max-w-full overflow-hidden rounded-2xl bg-[#070d1d] sm:rounded-3xl", className)}>
      <div className="h-[min(620px,calc(100dvh-10rem))] min-h-[420px] sm:min-h-[520px]">
        {projects.map((project, index) => {
          const position = projects.length % 2 ? index - (projects.length + 1) / 2 : index - projects.length / 2;
          return (
            <ProjectCard
              key={project.title}
              project={project}
              handleMove={handleMove}
              position={position}
              cardSize={cardSize}
            />
          );
        })}
      </div>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          type="button"
          onClick={() => handleMove(-1)}
          className="flex h-12 w-12 items-center justify-center border-2 border-white/15 bg-[#0b1224] text-zinc-200 transition-colors hover:border-indigo-300/60 hover:bg-indigo-500/20"
          aria-label="Previous project"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => handleMove(1)}
          className="flex h-12 w-12 items-center justify-center border-2 border-white/15 bg-[#0b1224] text-zinc-200 transition-colors hover:border-indigo-300/60 hover:bg-indigo-500/20"
          aria-label="Next project"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
