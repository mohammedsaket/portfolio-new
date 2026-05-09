"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type AnimatedPortfolioHeroLeadProps = {
  name: string;
  rotatingPhrases: readonly string[];
  eyebrow?: string;
  headline: string;
  intervalMs?: number;
};

/**
 * Portfolio hero lead: résumé pill, eyebrow, name + animated roles, then headline.
 */
export function AnimatedPortfolioHeroLead({
  name,
  rotatingPhrases,
  eyebrow,
  headline,
  intervalMs = 2200,
}: AnimatedPortfolioHeroLeadProps) {
  const phrases = useMemo(() => [...rotatingPhrases], [rotatingPhrases]);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (phrases.length <= 1) return;
    const id = window.setTimeout(() => {
      setPhraseIndex((previous) => (previous + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearTimeout(id);
  }, [phraseIndex, phrases.length, intervalMs]);

  return (
    <div className="flex w-full flex-col gap-6">

      <div className="flex max-w-3xl flex-col gap-4 text-left">
        {eyebrow ? (
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">{eyebrow}</p>
        ) : null}

        <h1 className="max-w-3xl text-pretty tracking-tighter">
          <span className="block bg-gradient-to-br from-zinc-50 via-zinc-100 to-zinc-500 bg-clip-text text-4xl font-semibold text-transparent sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {name}
          </span>

          <span
            aria-live="polite"
            aria-atomic="true"
            className="relative mt-3 block min-h-[2.75rem] w-full max-w-3xl overflow-hidden sm:mt-3.5 sm:min-h-[3.125rem] lg:mt-4 lg:min-h-[3.875rem] lg:pb-3 lg:pt-0.5"
          >
            <span className="sr-only">{phrases[phraseIndex]}</span>
            {phrases.map((phrase, index) => (
              <motion.span
                key={phrase}
                aria-hidden={phraseIndex !== index}
                className="absolute left-0 top-0 px-px text-xl font-semibold text-sky-200/95 sm:text-2xl lg:text-3xl"
                initial={{ opacity: 0, y: "-100%" }}
                transition={{ type: "spring", stiffness: 50 }}
                animate={
                  phraseIndex === index
                    ? { y: 0, opacity: 1 }
                    : {
                        y: phraseIndex > index ? "-150%" : "150%",
                        opacity: 0,
                      }
                }
              >
                {phrase}
              </motion.span>
            ))}
          </span>
        </h1>

        <p className="max-w-3xl pt-1 text-xl font-medium leading-snug tracking-tight text-zinc-100 sm:text-2xl sm:leading-snug lg:text-3xl lg:leading-snug">
          {headline}
        </p>
      </div>
    </div>
  );
}
