import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/content/home";

export function ProcessSection() {
  return (
    <section id={processSteps.id} className="section-gradient-alt px-5 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-12">
        <SectionHeading eyebrow={processSteps.eyebrow} title={processSteps.title} />
        <ol className="relative space-y-8 before:absolute before:left-5 before:top-0 before:h-[calc(100%-10px)] before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-white/25 before:to-transparent md:grid md:gap-8 md:before:hidden lg:grid-cols-5">
          {processSteps.steps.map((step, index) => (
            <li key={step.title} className="relative rounded-3xl border border-white/[0.06] p-6">
              <span className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-zinc-50">{step.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{step.subtitle}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
