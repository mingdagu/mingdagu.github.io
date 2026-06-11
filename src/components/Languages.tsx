"use client";

import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Language abilities with placeholder proficiency levels. */
export default function Languages() {
  const { t } = useLanguage();

  return (
    <Section
      id="languages"
      index="08"
      eyebrow={t.sections.languages.eyebrow}
      title={t.sections.languages.title}
    >
      <ul className="grid gap-5 sm:grid-cols-3">
        {t.languages.map((language) => (
          <li
            key={language.name}
            className="rounded-sm border border-ink/10 bg-white p-6"
          >
            <h3 className="font-serif text-lg text-navy">{language.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold">
              {language.level}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              {language.detail}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
