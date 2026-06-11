"use client";

import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Certifications and training (placeholder credentials). */
export default function Certifications() {
  const { t } = useLanguage();

  return (
    <Section
      id="certifications"
      index="07"
      eyebrow={t.sections.certifications.eyebrow}
      title={t.sections.certifications.title}
      tone="mist"
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {t.certifications.map((cert) => (
          <li
            key={cert.title}
            className="flex items-start justify-between gap-4 rounded-sm border border-ink/10 bg-white p-6"
          >
            <div>
              <h3 className="font-serif text-lg text-navy">{cert.title}</h3>
              <p className="mt-1 text-sm text-slate">{cert.issuer}</p>
            </div>
            <span className="shrink-0 text-sm font-medium text-gold">
              {cert.year}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
