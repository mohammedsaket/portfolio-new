"use client";

import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ExperienceLogoKey, ExperienceTimelineEntry } from "@/content/experience-timeline";
import eventosMark from "@/assets/eventos.png";
import prestoMark from "@/assets/presto.png";
import scryMark from "@/assets/scryai.png";
import tcsMark from "@/assets/tcs.png";

/**
 * Prefer `@/assets/*.png` (bundled StaticImageData). Do NOT `import x from "../../public/x.png"` —
 * `public/` is not a module directory; use URLs like `/x.png` with explicit width & height instead.
 */
const EXPERIENCE_LOGOS: Record<ExperienceLogoKey, typeof scryMark> = {
  scry: scryMark,
  presto: prestoMark,
  tcs: tcsMark,
  eventos: eventosMark,
};

function TimelineLogo({
  entry,
  className,
}: {
  entry: ExperienceTimelineEntry;
  className?: string;
}) {
  const src = EXPERIENCE_LOGOS[entry.logoKey];

  return (
    <Image
      src={src}
      alt={`${entry.company} logo`}
      width={src.width}
      height={src.height}
      sizes="56px"
      className={cn(
        "z-30 rounded-full border border-white/15 bg-zinc-950 object-contain object-center ring-1 ring-white/10",
        className,
      )}
      unoptimized
    />
  );
}

export function Timeline({ data }: { data: ExperienceTimelineEntry[] }) {
  const measureRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const measure = () => setHeight(el.getBoundingClientRect().height);
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, Math.max(height, 1)]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div ref={containerRef} className="w-full bg-transparent">
      <div ref={measureRef} className="relative mx-auto max-w-7xl pb-16">
        <div
          aria-hidden
          className="absolute left-8 top-0 w-[2px] overflow-hidden bg-gradient-to-b from-transparent via-white/18 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
          style={{ height: height ? `${height}px` : undefined }}
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-full rounded-full bg-gradient-to-t from-indigo-500 via-violet-500 to-transparent"
          />
        </div>

        <div className="flex flex-col gap-14 md:gap-28">
          {data.map((item) => (
            <div key={`${item.company}-${item.title}`} className="flex flex-col gap-8 md:flex-row md:gap-10">
              {/* Desktop: sticky rail aligned with vertical line */}
              <div className="sticky top-40 z-40 hidden max-w-[15rem] shrink-0 md:flex lg:max-w-sm">
                <div className="flex flex-row items-start gap-4">
                  <TimelineLogo entry={item} className="h-14 w-14 shrink-0" />
                  <h3 className="pt-2 text-left text-xl font-semibold tracking-tight text-zinc-300 lg:text-2xl">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="relative w-full min-w-0 px-4 pl-[4.75rem] pr-4 md:flex-1 md:pl-2 md:pr-6 lg:max-w-none">
                <div className="relative z-30 flex md:hidden">
                  <div className="-ml-1 flex flex-1 items-start gap-3">
                    <TimelineLogo entry={item} className="h-10 w-10 shrink-0" />
                    <h3 className="pt-2 text-xl font-semibold tracking-tight text-zinc-200">{item.title}</h3>
                  </div>
                </div>

                <motion.article
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, margin: "-12% 0px" }}
                  className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-5 sm:px-6 sm:py-6 md:mt-0"
                >
                  <p
                    className={cn(
                      "text-lg font-semibold tracking-tight",
                      item.accent === "indigo" && "text-indigo-200",
                      item.accent === "sky" && "text-sky-200",
                      item.accent === "amber" && "text-amber-200",
                      item.accent === "violet" && "text-violet-200",
                    )}
                  >
                    {item.role}
                  </p>
                  <div className="mt-2 text-sm font-medium text-zinc-100">{item.company}</div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-zinc-400">
                    <MapPin className="h-4 w-4 shrink-0 text-rose-400/90" aria-hidden />
                    <span>{item.location}</span>
                  </div>
                  <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
                    {item.achievements.map((achievement) => (
                      <li key={achievement.slice(0, 48)}>{achievement}</li>
                    ))}
                  </ul>
                </motion.article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
