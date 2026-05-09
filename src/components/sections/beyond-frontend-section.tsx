import { SectionHeading } from "@/components/ui/section-heading";
import { beyondFrontend } from "@/content/home";

export function BeyondFrontendSection() {
  return (
    <section id={beyondFrontend.id} className="section-gradient px-5 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <SectionHeading eyebrow={beyondFrontend.eyebrow} title={beyondFrontend.title} />
        <ul className="grid gap-4 md:grid-cols-2">
          {beyondFrontend.bullets.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-white/[0.05] bg-white/[0.015] px-5 py-4 text-sm text-zinc-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
