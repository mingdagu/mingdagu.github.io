"use client";

import type { ToolLevel } from "@/data/profile";
import Section from "./Section";
import { useLanguage } from "./LanguageProvider";

const levelStyles: Record<ToolLevel, string> = {
  Advanced: "bg-navy text-ivory",
  Proficient: "bg-gold-faint text-navy",
  Familiarity: "border border-ink/15 text-slate",
};

/** Tools and systems with honest proficiency labels. */
export default function Tools() {
  const { t } = useLanguage();

  return (
    <Section
      id="tools"
      index="06"
      eyebrow={t.sections.tools.eyebrow}
      title={t.sections.tools.title}
    >
      <ul className="flex flex-wrap gap-3">
        {t.tools.map((tool) => (
          <li
            key={tool.name}
            className="flex items-center gap-3 rounded-sm border border-ink/10 bg-white py-2.5 pl-4 pr-2.5"
          >
            <span className="text-sm font-medium text-ink">{tool.name}</span>
            <span
              className={`rounded-sm px-2 py-0.5 text-xs ${levelStyles[tool.level]}`}
            >
              {t.toolLevelLabels[tool.level]}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-slate">{t.toolsNote}</p>
    </Section>
  );
}
