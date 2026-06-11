interface SectionProps {
  id: string;
  /** Two-digit index shown in the eyebrow label, e.g. "02" */
  index: string;
  /** Short uppercase label above the title */
  eyebrow: string;
  title: string;
  /** Alternate background for visual rhythm */
  tone?: "ivory" | "mist";
  children: React.ReactNode;
}

/** Shared section shell: consistent spacing, eyebrow label and serif title. */
export default function Section({
  id,
  index,
  eyebrow,
  title,
  tone = "ivory",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={tone === "mist" ? "bg-mist" : "bg-ivory"}
      aria-labelledby={`${id}-title`}
    >
      <div className="mx-auto max-w-content px-6 py-20 sm:px-10 lg:py-24">
        <p className="eyebrow">
          {index} — {eyebrow}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-3 font-serif text-3xl text-navy sm:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
