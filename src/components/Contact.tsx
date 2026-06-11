"use client";

import { contactChannels } from "@/data/profile";
import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

/** Contact card with fictional details and the mandatory disclaimer. */
export default function Contact() {
  const { t } = useLanguage();

  return (
    <Section
      id="contact"
      index="09"
      eyebrow={t.sections.contact.eyebrow}
      title={t.sections.contact.title}
      tone="mist"
    >
      <div className="max-w-2xl rounded-sm border border-ink/10 bg-navy p-8 text-ivory sm:p-10">
        <p className="font-serif text-2xl">{t.profile.name}</p>
        <p className="mt-1 text-sm text-ivory/70">{t.profile.title}</p>

        <dl className="mt-8 space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <dt className="w-24 shrink-0 text-xs uppercase tracking-caps text-gold-soft">
              {t.contactLabels.email}
            </dt>
            <dd>
              <a
                href={`mailto:${contactChannels.email}`}
                className="underline decoration-gold-soft/50 underline-offset-4 transition-colors hover:text-gold-soft"
              >
                {contactChannels.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <dt className="w-24 shrink-0 text-xs uppercase tracking-caps text-gold-soft">
              {t.contactLabels.linkedin}
            </dt>
            <dd>
              <a
                href={contactChannels.linkedinUrl}
                rel="noopener noreferrer"
                className="underline decoration-gold-soft/50 underline-offset-4 transition-colors hover:text-gold-soft"
              >
                {contactChannels.linkedinLabel}
              </a>
            </dd>
          </div>
        </dl>

        <p className="mt-8 border-t border-ivory/15 pt-5 text-xs text-ivory/60">
          {t.disclaimer}
        </p>
      </div>
    </Section>
  );
}
