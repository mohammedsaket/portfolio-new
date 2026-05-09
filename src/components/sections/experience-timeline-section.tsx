"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Timeline } from "@/components/ui/timeline";
import { experienceTimeline } from "@/content/experience-timeline";

export function ExperienceTimelineSection() {
  return (
    <section
      id="experience"
      className="section-gradient relative overflow-hidden px-4 py-16 sm:px-5 sm:py-20"
    >
      <div className="pointer-events-none absolute left-0 top-1/4 h-64 w-64 rounded-full bg-indigo-500/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-64 w-64 rounded-full bg-sky-500/[0.06] blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "-8% 0px" }}
        >
          <SectionHeading
            eyebrow="Career"
            title="Work experience"
            description="A concise arc from product engineering to enterprise programs—aligned with the detail on the résumé page."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          className="mt-4"
        >
          <Timeline data={experienceTimeline} />
        </motion.div>
      </div>
    </section>
  );
}
