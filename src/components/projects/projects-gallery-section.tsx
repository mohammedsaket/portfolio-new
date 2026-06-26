"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { Maximize2, Minimize2, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { showcaseProjects } from "@/content/project-showcase";

const VIDEO_EXTENSIONS = [".mp4", ".mov", ".webm", ".m4v"];

function isVideo(path: string) {
  return VIDEO_EXTENSIONS.some((ext) => path.toLowerCase().endsWith(ext));
}

export function ProjectsGallerySection() {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeProject =
    activeProjectIndex === null ? null : showcaseProjects[activeProjectIndex];
  const activeMedia =
    activeProject && activeProject.images.length > 0
      ? activeProject.images[activeMediaIndex] ?? activeProject.images[0]
      : null;

  const openProject = (index: number) => {
    setActiveProjectIndex(index);
    setActiveMediaIndex(0);
  };

  const mediaViewportId = "projects-media-viewport";

  const toggleFullscreen = async () => {
    const target = document.getElementById(mediaViewportId);
    if (!target) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await target.requestFullscreen();
  };

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProjectIndex(null);
      if (event.key === "ArrowRight" && activeProject.images.length > 0) {
        setActiveMediaIndex((prev) => (prev + 1) % activeProject.images.length);
      }
      if (event.key === "ArrowLeft" && activeProject.images.length > 0) {
        setActiveMediaIndex(
          (prev) => (prev - 1 + activeProject.images.length) % activeProject.images.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const key = useMemo(
    () => `${activeProject?.title ?? "none"}:${activeMedia ?? "none"}`,
    [activeProject?.title, activeMedia],
  );

  return (
    <section id="projects-gallery" className="section-gradient px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Product builds, snapshots, and demos"
          description="Click any project to open a richer view with media, role, and technology context."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {showcaseProjects.map((project, index) => {
            const preview = project.images[0];
            const previewFailed = failedMedia[preview];
            return (
              <button
                key={project.title}
                type="button"
                onClick={() => openProject(index)}
                className="group rounded-3xl border border-white/[0.08] bg-white/[0.02] text-left transition hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-t-3xl border-b border-white/10 bg-zinc-900">
                  {preview && !previewFailed ? (
                    isVideo(preview) ? (
                      <video
                        src={preview}
                        className="h-full w-full object-cover"
                        muted
                        loop
                        autoPlay
                        playsInline
                        onError={() =>
                          setFailedMedia((prev) => ({ ...prev, [preview]: true }))
                        }
                      />
                    ) : (
                      <img
                        src={preview}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        onError={() =>
                          setFailedMedia((prev) => ({ ...prev, [preview]: true }))
                        }
                      />
                    )
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/20 via-zinc-900 to-sky-500/20 text-xs uppercase tracking-[0.25em] text-zinc-400">
                      Media preview
                    </div>
                  )}
                </div>
                <div className="space-y-3 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                    {project.role}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="line-clamp-3 text-sm text-zinc-400">{project.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeProject ? (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/75 p-4 md:items-center"
          role="dialog"
          aria-modal="true"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveProjectIndex(null);
          }}
        >
          <div className="relative max-h-[min(92dvh,920px)] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-[#070b18] p-4 md:p-6">
            <button
              type="button"
              onClick={() => setActiveProjectIndex(null)}
              className="absolute right-3 top-3 rounded-full border border-white/15 p-2 text-zinc-300 hover:bg-white/10"
              aria-label="Close project viewer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <div
                  id={mediaViewportId}
                  className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-zinc-900"
                >
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-black/40 p-2 text-zinc-100 backdrop-blur-sm hover:bg-black/60"
                    aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>
                  {activeMedia ? (
                    isVideo(activeMedia) ? (
                      <video
                        key={key}
                        src={activeMedia}
                        controls
                        className="h-full w-full object-contain"
                        onError={() =>
                          setFailedMedia((prev) => ({ ...prev, [activeMedia]: true }))
                        }
                      />
                    ) : failedMedia[activeMedia] ? (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/20 via-zinc-900 to-sky-500/20 text-sm text-zinc-400">
                        Media not found at <code className="ml-1">{activeMedia}</code>
                      </div>
                    ) : (
                      <img
                        key={key}
                        src={activeMedia}
                        alt={activeProject.title}
                        className="h-full w-full object-contain"
                        onError={() =>
                          setFailedMedia((prev) => ({ ...prev, [activeMedia]: true }))
                        }
                      />
                    )
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
                      No media available
                    </div>
                  )}
                </div>

                {activeProject.images.length > 0 ? (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {activeProject.images.map((mediaPath, index) => (
                    <button
                      key={mediaPath + index}
                      type="button"
                      onClick={() => setActiveMediaIndex(index)}
                      className={`h-16 w-24 shrink-0 overflow-hidden rounded-md border ${
                        index === activeMediaIndex
                          ? "border-sky-400"
                          : "border-white/15 hover:border-white/35"
                      }`}
                    >
                      {isVideo(mediaPath) ? (
                        <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-[10px] uppercase tracking-wide text-zinc-300">
                          Video
                        </div>
                      ) : (
                        <img
                          src={mediaPath}
                          alt={`${activeProject.title} media ${index + 1}`}
                          className="h-full w-full object-cover"
                          onError={() =>
                            setFailedMedia((prev) => ({ ...prev, [mediaPath]: true }))
                          }
                        />
                      )}
                    </button>
                  ))}
                </div>
                ) : null}
              </div>

              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                  {activeProject.role}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  {activeProject.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {activeProject.description}
                </p>
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex text-sm font-semibold text-indigo-200 hover:text-white"
                  >
                    Open live site →
                  </a>
                ) : null}
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/12 px-3 py-1 text-xs text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
