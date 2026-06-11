"use client";

import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Executive summary: a few measured paragraphs, no embellishment. */
export default function Summary() {
  const { t } = useLanguage();

  return (
    <Section
      id="summary"
      index="01"
      eyebrow={t.sections.summary.eyebrow}
      title={t.sections.summary.title}
      tone="mist"
    >
      <div className="max-w-3xl space-y-5 border-l-2 border-gold pl-6">
        {t.summaryParagraphs.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-slate">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
