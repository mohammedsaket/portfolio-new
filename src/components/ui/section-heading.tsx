type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl";

  return (
    <div className={`mb-12 space-y-4 ${alignClass}`}>
      {eyebrow ? (
        <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}
