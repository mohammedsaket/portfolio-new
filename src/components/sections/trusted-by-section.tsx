import { SectionHeading } from "@/components/ui/section-heading";
import { trustedBy } from "@/content/home";

export function TrustedBySection() {
  return (
    <section className="border-b border-white/[0.05] px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={trustedBy.heading} />
        <div className="grid gap-12 md:grid-cols-4">
          {trustedBy.companies.map((co) => (
            <article key={co.name} className="space-y-3">
              <p className="text-lg font-semibold text-zinc-50">{co.name}</p>
              <p className="text-sm leading-relaxed text-zinc-400">{co.context}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
