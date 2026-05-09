import { SectionHeading } from "@/components/ui/section-heading";
import { expertiseGroups } from "@/content/home";

export function ExpertiseSection() {
  return (
    <section id="expertise" className="section-gradient px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Core expertise"
          title="Depth across engineering, product, architecture, and leadership"
          description="Organized by capability to show technical depth, product judgment, and leadership range at a glance."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {expertiseGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-3xl border border-white/6 bg-white/2 p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-200">
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2.5 text-sm">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/3 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
