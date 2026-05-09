"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

interface Recommendation {
  name: string;
  title: string;
  company: string;
  relationship: string;
  text: string;
}

const recommendations: Recommendation[] = [
  {
    name: "Gopal Samant",
    title: "GenAI/ML & Data Engineering",
    company: "",
    relationship: "Managed Mohammed directly",
    text: "Saket's work has been impressive as technical lead and specially as a Lead Front-End Engineer. He has been very consistent, on time with his delivery and always demonstrated strong technical expertise in designing and building robust, scalable solutions. Additionally he is very accountable and takes complete ownership of his projects & team, delivers results in most complex and challenging project, proposals, POC / Solutions. His combination of hands-on technical strength, leadership, and proactive involvement added significant value to the team.",
  },
  {
    name: "Kalyan Chandra",
    title: "Solutions Architect",
    company: "Wipro",
    relationship: "Worked with Mohammed on the same team",
    text: "Saket's technical leadership on projects such as Apple IHU showcased his ability to blend deep technical knowledge with a precise understanding of business goals. In developing advanced React solutions, Saket was instrumental in integrating real-time visualization and reporting modules that turned raw data into actionable insights for end users. His ability to interpret requirements and transform them into reliable, user-friendly dashboards enabled stakeholders to make informed decisions swiftly. Saket's commitment to delivering clear, results-oriented features repeatedly led to measurable improvements in project outcomes. Working alongside Saket, I was particularly impressed by his dedication to quality, his collaborative spirit, and his innovative problem-solving on challenging initiatives like Apple IHU. Saket is an invaluable asset for any team seeking robust, actionable analytics and next-generation user experiences.",
  },
  {
    name: "Gagan H. Malik",
    title: "Experience Designer",
    company: "gaganmalik.io",
    relationship: "Managed Mohammed directly",
    text: "Mohammed Saket stands out as an exceptional front-end engineer. I collaborated with him at Apple and Presto, where he consistently solved problems with simple, practical solutions. He's approachable and always ready to support the team. Mohammed delivers results quickly and pays close attention to every detail. Forward-thinking teams gain an invaluable asset when they add Saket to their ranks.",
  },
  {
    name: "Gaurav Wadhwa",
    title: "Engineering Leader",
    company: "Apple",
    relationship: "Worked with Mohammed but on different teams",
    text: "I worked with Saket for sometime in developing Analytics with dynamic and scalable end to end solution. He is good as full stack developer and a good team player.",
  },
];

function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  return (
    <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-sm backdrop-blur-sm sm:p-8">
      <div className="mb-4">
        <Quote className="h-8 w-8 text-zinc-500" />
      </div>
      <blockquote className="mb-6">
        <p className="text-base leading-relaxed text-zinc-300">{recommendation.text}</p>
      </blockquote>
      <div className="border-t border-white/10 pt-4">
        <div className="font-semibold text-zinc-100">{recommendation.name}</div>
        <div className="mt-1 text-sm text-zinc-400">
          {recommendation.title}
          {recommendation.company ? ` at ${recommendation.company}` : ""}
        </div>
        <div className="mt-1 text-xs text-zinc-500">{recommendation.relationship}</div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % recommendations.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => setCurrentIndex(index);
  const goToPrevious = () =>
    setCurrentIndex((prev) => (prev - 1 + recommendations.length) % recommendations.length);
  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % recommendations.length);

  return (
    <section id="recommendations" className="section-gradient px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Recommendations"
          title="What Colleagues Say"
          description="Feedback from managers and teammates I've worked with across different projects and companies."
        />

        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="relative mt-12">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={goToPrevious}
              className="hidden shrink-0 rounded-full border border-white/15 bg-black/35 p-2.5 text-zinc-200 backdrop-blur-sm transition hover:bg-black/60 sm:inline-flex"
              aria-label="Previous recommendation"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="min-w-0 flex-1 overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -80 }}
                  transition={{ duration: 0.3 }}
                >
                  <RecommendationCard recommendation={recommendations[currentIndex]} />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={goToNext}
              className="hidden shrink-0 rounded-full border border-white/15 bg-black/35 p-2.5 text-zinc-200 backdrop-blur-sm transition hover:bg-black/60 sm:inline-flex"
              aria-label="Next recommendation"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex justify-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={goToPrevious}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-zinc-200 backdrop-blur-sm transition hover:bg-black/60"
              aria-label="Previous recommendation"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-zinc-200 backdrop-blur-sm transition hover:bg-black/60"
              aria-label="Next recommendation"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex justify-center gap-2 sm:mt-7">
            {recommendations.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-8 bg-zinc-100"
                    : "w-2 bg-zinc-600 hover:bg-zinc-500"
                }`}
                aria-label={`Go to recommendation ${index + 1}`}
                type="button"
              />
            ))}
          </div>

          <div className="mt-4 text-center text-xs text-zinc-500">
            {currentIndex + 1} / {recommendations.length}
          </div>
        </div>
      </div>
    </section>
  );
}
