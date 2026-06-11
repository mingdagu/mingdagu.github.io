"use client";

import { useLanguage } from "./LanguageProvider";

/** Quiet footer with privacy-friendly note. */
export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-ink/10 bg-ivory">
      <div className="mx-auto flex max-w-content flex-col gap-3 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="font-serif text-sm text-navy">{t.profile.name}</p>
        <p className="max-w-md text-xs leading-relaxed text-slate">
          {t.footerNote}
        </p>
      </div>
    </footer>
  );
}
