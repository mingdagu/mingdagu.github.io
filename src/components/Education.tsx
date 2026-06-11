"use client";

import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Education: Chinese bachelor's and German master's degrees (fictional institutions). */
export default function Education() {
  const { t } = useLanguage();

  return (
    <Section
      id="education"
      index="04"
      eyebrow={t.sections.education.eyebrow}
      title={t.sections.education.title}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {t.education.map((item) => (
          <article
            key={item.degree}
            className="rounded-sm border border-ink/10 bg-white p-6"
          >
            <p className="text-sm uppercase tracking-caps text-slate">
              {item.period}
            </p>
            <h3 className="mt-2 font-serif text-xl text-navy">{item.degree}</h3>
            <p className="mt-1 text-sm text-slate">
              {item.institution}
              {item.note ? (
                <span className="text-slate/70"> ({item.note})</span>
              ) : null}
            </p>
            <p className="text-sm text-slate">{item.location}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
