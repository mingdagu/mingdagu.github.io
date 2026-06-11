"use client";

import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Core competencies as a restrained card grid. */
export default function Competencies() {
  const { t } = useLanguage();

  return (
    <Section
      id="competencies"
      index="02"
      eyebrow={t.sections.competencies.eyebrow}
      title={t.sections.competencies.title}
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.competencies.map((item) => (
          <li
            key={item.title}
            className="rounded-sm border border-ink/10 bg-white p-6 transition-shadow hover:shadow-sm"
          >
            <h3 className="font-serif text-lg text-navy">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
