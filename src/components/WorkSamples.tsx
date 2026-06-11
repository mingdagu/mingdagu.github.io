"use client";

import FallbackImage from "./FallbackImage";
import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Selected finance work samples — every figure is sample data. */
export default function WorkSamples() {
  const { t } = useLanguage();

  return (
    <Section
      id="work-samples"
      index="05"
      eyebrow={t.sections.workSamples.eyebrow}
      title={t.sections.workSamples.title}
      tone="mist"
    >
      <p className="-mt-4 mb-8 max-w-2xl text-sm text-slate">
        {t.workSamplesNote}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.workSamples.map((sample) => (
          <article
            key={sample.title}
            className="flex flex-col overflow-hidden rounded-sm border border-ink/10 bg-white"
          >
            <FallbackImage
              src={sample.image}
              alt={sample.title}
              className="aspect-[16/10] w-full border-b border-ink/10 object-cover"
              fallbackLabel={sample.title}
              variant="preview"
            />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif text-lg text-navy">{sample.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
                {sample.description}
              </p>
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label="Skills demonstrated"
              >
                {sample.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-sm bg-gold-faint px-2.5 py-1 text-xs font-medium text-navy"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
