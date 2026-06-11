"use client";

import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Professional experience as a vertical timeline. */
export default function Experience() {
  const { t } = useLanguage();

  return (
    <Section
      id="experience"
      index="03"
      eyebrow={t.sections.experience.eyebrow}
      title={t.sections.experience.title}
      tone="mist"
    >
      <ol className="space-y-12 border-l border-ink/15 pl-8">
        {t.experiences.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[2.45rem] top-2 h-3 w-3 rounded-full border-2 border-gold bg-ivory"
            />
            <p className="text-sm uppercase tracking-caps text-slate">
              {job.period}
            </p>
            <h3 className="mt-1 font-serif text-2xl text-navy">{job.role}</h3>
            <p className="mt-1 text-sm text-slate">
              <span className="font-medium text-ink">{job.company}</span>
              <span className="text-slate/70"> ({job.companyNote})</span>
              {" · "}
              {job.location}
            </p>
            <ul className="mt-4 max-w-3xl space-y-2">
              {job.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-sm leading-relaxed text-slate"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
