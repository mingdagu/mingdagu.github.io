"use client";

import { localeMeta, type Locale } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";

const locales: Locale[] = ["en", "de", "zh"];

/** Sticky top bar: anchor navigation + EN/DE/中文 language switcher. */
export default function Header() {
  const { locale, setLocale, t } = useLanguage();

  const navItems = [
    { href: "#summary", label: t.nav.summary },
    { href: "#experience", label: t.nav.experience },
    { href: "#work-samples", label: t.nav.workSamples },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-6 py-4 sm:px-10">
        <a href="#top" className="font-serif text-lg text-navy">
          {t.profile.name}
        </a>
        <div className="flex items-center gap-5 sm:gap-8">
          <nav aria-label="Main navigation" className="hidden sm:block">
            <ul className="flex items-center gap-5 sm:gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div
            role="group"
            aria-label="Language selection"
            className="flex items-center rounded-sm border border-ink/15"
          >
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                aria-pressed={locale === code}
                className={`px-2.5 py-1 text-xs font-medium transition-colors ${
                  locale === code
                    ? "bg-navy text-ivory"
                    : "text-slate hover:text-gold"
                }`}
              >
                {localeMeta[code].label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
