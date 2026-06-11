"use client";

import { assets } from "@/data/profile";
import FallbackImage from "./FallbackImage";
import { useLanguage } from "./LanguageProvider";

/** Executive hero: name, positioning, primary actions and portrait. */
export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="bg-ivory" aria-label="Introduction">
      <div className="mx-auto grid max-w-content items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[3fr,2fr] lg:py-28">
        <div>
          <p className="eyebrow">{t.profile.location}</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-navy sm:text-6xl">
            {t.profile.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-gold">
            {t.profile.title}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
            {t.profile.tagline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={assets.resumeUrl}
              download
              className="rounded-sm bg-navy px-7 py-3 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-ink"
            >
              {t.hero.downloadResume}
            </a>
            <a
              href="#contact"
              className="rounded-sm border border-navy px-7 py-3 text-sm font-medium tracking-wide text-navy transition-colors hover:border-gold hover:text-gold"
            >
              {t.hero.contact}
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-sm border border-ink/10 shadow-sm">
            <FallbackImage
              src={assets.portraitImage}
              alt={`Professional portrait of ${t.profile.name}`}
              className="aspect-[4/5] w-full object-cover"
              fallbackLabel={assets.initials}
              variant="portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
