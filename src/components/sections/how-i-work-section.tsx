import { SectionHeading } from "@/components/ui/section-heading";
import { howIWork } from "@/content/home";

export function HowIWorkSection() {
  return (
    <section id={howIWork.id} className="section-gradient px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl space-y-12">
        <SectionHeading eyebrow={howIWork.eyebrow} title={howIWork.title} />
        <div className="grid gap-6 md:grid-cols-2">
          {howIWork.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-6"
            >
              <h3 className="text-lg font-semibold text-zinc-50">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
