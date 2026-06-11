/**
 * ============================================================
 *  SINGLE SOURCE OF CONTENT — TRILINGUAL (EN / DE / ZH)
 *  All text shown on the website lives in this file, once per
 *  language. Edit the values below — no component changes are
 *  required. The language switcher in the header reads from
 *  the `content` record at the bottom.
 *
 *  IMPORTANT: Companies, schools, certificates and figures in
 *  this file are FICTIONAL sample content for a portfolio
 *  prototype. Replace deliberately before real job-search use.
 * ============================================================
 */

/* ----------------------------- Types ----------------------------- */

export type Locale = "en" | "de" | "zh";

export interface ProfileBlock {
  name: string;
  title: string;
  tagline: string;
  location: string;
}

export interface SectionMeta {
  eyebrow: string;
  title: string;
}

export interface Competency {
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  /** Reminder that the employer name is invented */
  companyNote: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  note?: string;
}

export interface WorkSample {
  title: string;
  description: string;
  skills: string[];
  /** Local preview image path (graceful fallback if missing) */
  image: string;
}

export type ToolLevel = "Advanced" | "Proficient" | "Familiarity";

export interface Tool {
  name: string;
  level: ToolLevel;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface LanguageSkill {
  name: string;
  level: string;
  detail: string;
}

export interface SiteContent {
  profile: ProfileBlock;
  nav: { summary: string; experience: string; workSamples: string; contact: string };
  hero: { downloadResume: string; contact: string };
  sections: {
    summary: SectionMeta;
    competencies: SectionMeta;
    experience: SectionMeta;
    education: SectionMeta;
    workSamples: SectionMeta;
    tools: SectionMeta;
    certifications: SectionMeta;
    languages: SectionMeta;
    contact: SectionMeta;
  };
  summaryParagraphs: string[];
  competencies: Competency[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  workSamples: WorkSample[];
  workSamplesNote: string;
  tools: Tool[];
  toolLevelLabels: Record<ToolLevel, string>;
  toolsNote: string;
  certifications: Certification[];
  languages: LanguageSkill[];
  contactLabels: { email: string; linkedin: string };
  disclaimer: string;
  footerNote: string;
}

/* ------------------- Shared, language-independent ------------------- */

export const assets = {
  portraitImage: "/images/executive-portrait.jpg",
  initials: "ZZ",
  resumeUrl: "/resume-placeholder.pdf",
};

export const contactChannels = {
  email: "finance.portfolio@example.com",
  linkedinLabel: "linkedin.com/in/finance-portfolio-demo",
  linkedinUrl: "https://linkedin.com/in/finance-portfolio-demo",
};

export const localeMeta: Record<Locale, { label: string; htmlLang: string }> = {
  en: { label: "EN", htmlLang: "en" },
  de: { label: "DE", htmlLang: "de" },
  zh: { label: "中文", htmlLang: "zh-CN" },
};

const sampleImages = {
  bankReconciliation: "/images/bank-reconciliation-preview.jpg",
  invoiceTracking: "/images/invoice-tracking-preview.jpg",
  monthlyExpense: "/images/monthly-expense-preview.jpg",
  arAging: "/images/ar-aging-preview.jpg",
  budgetVsActual: "/images/budget-vs-actual-preview.jpg",
};

/* ----------------------------- English ----------------------------- */

const en: SiteContent = {
  profile: {
    name: "Zhuochao Zhang",
    title: "Finance & Accounting Specialist",
    tagline:
      "Reliable financial operations across AP/AR, reconciliation and month-end closing — built on four years of multinational experience in China and Germany.",
    location: "Cologne, Germany",
  },
  nav: {
    summary: "Summary",
    experience: "Experience",
    workSamples: "Work Samples",
    contact: "Contact",
  },
  hero: { downloadResume: "Download Resume", contact: "Contact" },
  sections: {
    summary: { eyebrow: "Profile", title: "Executive Summary" },
    competencies: { eyebrow: "Capabilities", title: "Core Competencies" },
    experience: { eyebrow: "Career", title: "Professional Experience" },
    education: { eyebrow: "Academic", title: "Education" },
    workSamples: { eyebrow: "Portfolio", title: "Selected Finance Work Samples" },
    tools: { eyebrow: "Toolkit", title: "Tools & Systems" },
    certifications: { eyebrow: "Credentials", title: "Certifications & Training" },
    languages: { eyebrow: "Communication", title: "Languages" },
    contact: { eyebrow: "Get in touch", title: "Contact" },
  },
  summaryParagraphs: [
    "I am a finance and accounting specialist with four years of professional experience in multinational environments across China and Germany, currently based in Cologne.",
    "My core work covers accounts payable and receivable, invoice management, bank reconciliation and month-end closing support, always with a clear focus on data accuracy and well-documented processes.",
    "I prepare management-ready reports in Excel — from expense summaries to budget-versus-actual analyses — and I take pride in numbers that reconcile to the cent.",
    "Having completed a bachelor's degree in accounting in China and a master's degree in finance in Germany, I work comfortably across Chinese, English and German business contexts, and I treat compliance and internal-control awareness as a daily habit rather than a checkbox.",
  ],
  competencies: [
    { title: "Financial Reporting", description: "Preparing accurate, well-structured monthly and ad-hoc reports for management review." },
    { title: "Invoice Management", description: "Processing, verifying and tracking incoming and outgoing invoices through their full lifecycle." },
    { title: "Accounts Payable", description: "Vendor invoice verification, payment-run preparation and supplier account reconciliation." },
    { title: "Accounts Receivable", description: "Customer invoicing, incoming-payment matching and structured dunning follow-up." },
    { title: "Bank Reconciliation", description: "Matching bank statements against ledger entries and resolving open items methodically." },
    { title: "Month-End Closing Support", description: "Accruals support, account clearing and closing checklists delivered on schedule." },
    { title: "Excel Reporting", description: "Pivot tables, lookup functions and Power Query for clean, repeatable reporting workflows." },
    { title: "Budget vs Actual Analysis", description: "Tracking variances against budget and explaining deviations with clear commentary." },
    { title: "Process Documentation", description: "Writing step-by-step procedure documents so finance processes survive handovers." },
    { title: "Data Accuracy & Compliance", description: "Four-eyes mindset, audit-ready records and consistent adherence to internal controls." },
  ],
  experiences: [
    {
      role: "Finance & Accounting Specialist",
      company: "Nordwind Consumer Goods GmbH",
      companyNote: "fictional company",
      location: "Cologne, Germany",
      period: "Oct 2024 – Present",
      highlights: [
        "Process around 400 vendor and customer invoices per month in the ERP system, maintaining a documented error rate below one percent.",
        "Perform weekly bank reconciliations for three company accounts and clear open items ahead of the monthly closing deadline.",
        "Support month-end closing with accrual preparation, intercompany balance confirmation and closing-checklist ownership for assigned accounts.",
        "Rebuilt the team's invoice-tracking workbook with Power Query, reducing manual preparation time for the weekly AP status report by roughly a third.",
        "Act as the finance team's contact for Chinese-speaking suppliers, clarifying invoice and payment questions in Chinese, English and German.",
      ],
    },
    {
      role: "Working Student, Finance Operations",
      company: "Albers & Sohn Logistik AG",
      companyNote: "fictional company",
      location: "Cologne, Germany",
      period: "Mar 2023 – Aug 2024",
      highlights: [
        "Supported the accounts payable team with invoice data entry, three-way matching and master-data maintenance during the master's programme.",
        "Prepared the monthly travel-expense summary for approximately 120 employees and flagged policy deviations for review.",
        "Helped migrate supplier records to a new ERP module by validating and cleaning master data across roughly 800 vendor accounts.",
      ],
    },
    {
      role: "Accounts Payable Accountant",
      company: "Meridian Pacific Trading Co., Ltd.",
      companyNote: "fictional company",
      location: "Shanghai, China",
      period: "Jul 2019 – Aug 2021",
      highlights: [
        "Handled end-to-end accounts payable for a trading subsidiary of an international group, covering invoice verification, booking and payment-run preparation.",
        "Reconciled supplier statements quarterly and resolved long-standing open items, keeping overdue positions consistently low.",
        "Prepared monthly expense reports and supported the budget-versus-actual review for two cost centres.",
        "Documented the AP process in a bilingual (Chinese/English) manual that became the onboarding standard for new team members.",
      ],
    },
  ],
  education: [
    {
      degree: "M.Sc. Finance & Accounting",
      institution: "Westfalia University of Applied Sciences",
      location: "Cologne, Germany",
      period: "2021 – 2023",
      note: "fictional institution",
    },
    {
      degree: "B.Mgmt. Accounting",
      institution: "Jiangnan Modern University",
      location: "Shanghai, China",
      period: "2015 – 2019",
      note: "fictional institution",
    },
  ],
  workSamples: [
    {
      title: "Bank Reconciliation Template",
      description: "A structured monthly reconciliation workbook matching sample bank statements against ledger entries, with an open-item log and sign-off section.",
      skills: ["Bank Reconciliation", "Excel Structure", "Audit Trail"],
      image: sampleImages.bankReconciliation,
    },
    {
      title: "Invoice Tracking Sheet",
      description: "An AP/AR tracking sheet covering invoice status from receipt to payment, with due-date alerts and approval-stage columns — built entirely on sample data.",
      skills: ["Invoice Management", "Conditional Formatting", "Process Design"],
      image: sampleImages.invoiceTracking,
    },
    {
      title: "Monthly Expense Report",
      description: "A management-ready expense summary by cost centre and category, with month-over-month comparison and short variance commentary on fictional figures.",
      skills: ["Excel Reporting", "Pivot Tables", "Management Reporting"],
      image: sampleImages.monthlyExpense,
    },
    {
      title: "Accounts Receivable Aging Report",
      description: "An AR aging analysis bucketing sample receivables into 0–30, 31–60, 61–90 and 90+ days, with a prioritised follow-up list for dunning.",
      skills: ["Accounts Receivable", "Aging Analysis", "Risk Awareness"],
      image: sampleImages.arAging,
    },
    {
      title: "Budget vs Actual Analysis",
      description: "A quarterly budget-versus-actual comparison with variance percentages, traffic-light indicators and a one-page summary for management — all sample data.",
      skills: ["Budget vs Actual", "Variance Analysis", "Data Visualisation"],
      image: sampleImages.budgetVsActual,
    },
  ],
  workSamplesNote:
    "All previews below are built on fictional sample data and illustrate working methods, not confidential material.",
  tools: [
    { name: "Excel", level: "Advanced" },
    { name: "Pivot Tables", level: "Advanced" },
    { name: "XLOOKUP / VLOOKUP", level: "Advanced" },
    { name: "Power Query", level: "Proficient" },
    { name: "Google Sheets", level: "Proficient" },
    { name: "DATEV", level: "Familiarity" },
    { name: "SAP", level: "Familiarity" },
    { name: "Oracle / NetSuite", level: "Familiarity" },
    { name: "Basic SQL", level: "Familiarity" },
  ],
  toolLevelLabels: {
    Advanced: "Advanced",
    Proficient: "Proficient",
    Familiarity: "Familiarity",
  },
  toolsNote:
    "Proficiency labels are kept deliberately honest: “Familiarity” marks systems used in guided or limited scope, not expert command.",
  certifications: [
    { title: "Accounting Fundamentals", issuer: "Sample Institute of Finance (placeholder)", year: "2022" },
    { title: "Excel for Finance Professionals", issuer: "Sample Online Academy (placeholder)", year: "2023" },
    { title: "Financial Reporting Essentials", issuer: "Sample Professional Training Centre (placeholder)", year: "2024" },
    { title: "German / English Business Communication", issuer: "Sample Language Institute (placeholder)", year: "2023" },
  ],
  languages: [
    { name: "Chinese (Mandarin)", level: "Native", detail: "Mother tongue; business correspondence and supplier communication." },
    { name: "English", level: "Fluent (C1 placeholder)", detail: "Daily working language in reporting and international coordination." },
    { name: "German", level: "Professional (B2 placeholder)", detail: "Working language for internal processes and German accounting context." },
  ],
  contactLabels: { email: "Email", linkedin: "LinkedIn" },
  disclaimer: "This prototype uses fictional content and sample data only.",
  footerNote:
    "No cookies, no tracking, no analytics. This page is a static prototype with fictional content and sample data only.",
};

/* ----------------------------- German ----------------------------- */

const de: SiteContent = {
  profile: {
    name: "Zhuochao Zhang",
    title: "Finanz- und Buchhaltungsspezialistin",
    tagline:
      "Verlässliche Finanzprozesse in Kreditoren- und Debitorenbuchhaltung, Kontenabstimmung und Monatsabschluss — auf Basis von vier Jahren internationaler Erfahrung in China und Deutschland.",
    location: "Köln, Deutschland",
  },
  nav: {
    summary: "Profil",
    experience: "Erfahrung",
    workSamples: "Arbeitsproben",
    contact: "Kontakt",
  },
  hero: { downloadResume: "Lebenslauf herunterladen", contact: "Kontakt" },
  sections: {
    summary: { eyebrow: "Profil", title: "Berufliches Profil" },
    competencies: { eyebrow: "Kompetenzen", title: "Kernkompetenzen" },
    experience: { eyebrow: "Werdegang", title: "Berufserfahrung" },
    education: { eyebrow: "Akademisch", title: "Ausbildung" },
    workSamples: { eyebrow: "Portfolio", title: "Ausgewählte Arbeitsproben" },
    tools: { eyebrow: "Werkzeuge", title: "Tools & Systeme" },
    certifications: { eyebrow: "Qualifikationen", title: "Zertifikate & Weiterbildung" },
    languages: { eyebrow: "Kommunikation", title: "Sprachen" },
    contact: { eyebrow: "Kontakt aufnehmen", title: "Kontakt" },
  },
  summaryParagraphs: [
    "Ich bin Finanz- und Buchhaltungsspezialistin mit vier Jahren Berufserfahrung in internationalen Unternehmen in China und Deutschland und lebe derzeit in Köln.",
    "Meine Kernaufgaben umfassen Kreditoren- und Debitorenbuchhaltung, Rechnungsmanagement, Bankabstimmung und die Unterstützung des Monatsabschlusses — stets mit klarem Fokus auf Datengenauigkeit und sauber dokumentierten Prozessen.",
    "Ich erstelle managementtaugliche Berichte in Excel, von Kostenübersichten bis zu Plan-Ist-Analysen, und lege Wert darauf, dass Zahlen auf den Cent genau abgestimmt sind.",
    "Mit einem Bachelorabschluss im Rechnungswesen aus China und einem Masterabschluss in Finance aus Deutschland bewege ich mich sicher im chinesischen, englischen und deutschen Geschäftsumfeld — Compliance und internes Kontrollbewusstsein sind für mich tägliche Praxis, kein Häkchen auf einer Liste.",
  ],
  competencies: [
    { title: "Finanzberichterstattung", description: "Erstellung präziser, klar strukturierter Monats- und Ad-hoc-Berichte für das Management." },
    { title: "Rechnungsmanagement", description: "Erfassung, Prüfung und Nachverfolgung von Ein- und Ausgangsrechnungen über den gesamten Lebenszyklus." },
    { title: "Kreditorenbuchhaltung", description: "Rechnungsprüfung, Vorbereitung von Zahlläufen und Abstimmung von Lieferantenkonten." },
    { title: "Debitorenbuchhaltung", description: "Kundenfakturierung, Zuordnung von Zahlungseingängen und strukturiertes Mahnwesen." },
    { title: "Bankabstimmung", description: "Abgleich von Kontoauszügen mit Hauptbuchbuchungen und methodische Klärung offener Posten." },
    { title: "Monatsabschluss-Support", description: "Unterstützung bei Abgrenzungen, Kontenklärung und termingerechten Abschluss-Checklisten." },
    { title: "Excel-Reporting", description: "Pivot-Tabellen, Verweisfunktionen und Power Query für saubere, wiederholbare Reporting-Abläufe." },
    { title: "Plan-Ist-Analyse", description: "Verfolgung von Budgetabweichungen und nachvollziehbare Kommentierung der Ursachen." },
    { title: "Prozessdokumentation", description: "Schritt-für-Schritt-Verfahrensanweisungen, damit Finanzprozesse Übergaben überstehen." },
    { title: "Datengenauigkeit & Compliance", description: "Vier-Augen-Prinzip, revisionssichere Unterlagen und konsequente Einhaltung interner Kontrollen." },
  ],
  experiences: [
    {
      role: "Finanz- und Buchhaltungsspezialistin",
      company: "Nordwind Consumer Goods GmbH",
      companyNote: "fiktives Unternehmen",
      location: "Köln, Deutschland",
      period: "Okt. 2024 – heute",
      highlights: [
        "Bearbeitung von rund 400 Eingangs- und Ausgangsrechnungen pro Monat im ERP-System mit einer dokumentierten Fehlerquote unter einem Prozent.",
        "Wöchentliche Bankabstimmung für drei Firmenkonten und Klärung offener Posten vor dem Monatsabschluss-Stichtag.",
        "Unterstützung des Monatsabschlusses durch Abgrenzungsbuchungen, Intercompany-Saldenbestätigung und Verantwortung für Abschluss-Checklisten zugewiesener Konten.",
        "Neuaufbau der Rechnungsverfolgung des Teams mit Power Query; der manuelle Aufwand für den wöchentlichen Kreditoren-Statusbericht sank um rund ein Drittel.",
        "Ansprechpartnerin des Finanzteams für chinesischsprachige Lieferanten; Klärung von Rechnungs- und Zahlungsfragen auf Chinesisch, Englisch und Deutsch.",
      ],
    },
    {
      role: "Werkstudentin, Finance Operations",
      company: "Albers & Sohn Logistik AG",
      companyNote: "fiktives Unternehmen",
      location: "Köln, Deutschland",
      period: "März 2023 – Aug. 2024",
      highlights: [
        "Unterstützung der Kreditorenbuchhaltung bei Rechnungserfassung, Three-Way-Matching und Stammdatenpflege während des Masterstudiums.",
        "Erstellung der monatlichen Reisekostenübersicht für rund 120 Mitarbeitende und Kennzeichnung von Richtlinienabweichungen zur Prüfung.",
        "Mitwirkung an der Migration von Lieferantendaten in ein neues ERP-Modul durch Validierung und Bereinigung von rund 800 Kreditorenstammsätzen.",
      ],
    },
    {
      role: "Kreditorenbuchhalterin",
      company: "Meridian Pacific Trading Co., Ltd.",
      companyNote: "fiktives Unternehmen",
      location: "Shanghai, China",
      period: "Juli 2019 – Aug. 2021",
      highlights: [
        "Eigenständige Kreditorenbuchhaltung für die Handelstochter einer internationalen Gruppe: Rechnungsprüfung, Verbuchung und Vorbereitung der Zahlläufe.",
        "Quartalsweise Abstimmung von Lieferantenkonten und Klärung langjähriger offener Posten; überfällige Positionen blieben durchgehend niedrig.",
        "Erstellung monatlicher Kostenberichte und Mitwirkung am Plan-Ist-Vergleich für zwei Kostenstellen.",
        "Dokumentation des Kreditorenprozesses in einem zweisprachigen Handbuch (Chinesisch/Englisch), das zum Onboarding-Standard des Teams wurde.",
      ],
    },
  ],
  education: [
    {
      degree: "M.Sc. Finance & Accounting",
      institution: "Westfalia University of Applied Sciences",
      location: "Köln, Deutschland",
      period: "2021 – 2023",
      note: "fiktive Hochschule",
    },
    {
      degree: "B.Mgmt. Rechnungswesen",
      institution: "Jiangnan Modern University",
      location: "Shanghai, China",
      period: "2015 – 2019",
      note: "fiktive Hochschule",
    },
  ],
  workSamples: [
    {
      title: "Bankabstimmungs-Vorlage",
      description: "Strukturierte monatliche Abstimmungsmappe, die Beispiel-Kontoauszüge mit Hauptbuchbuchungen abgleicht — inklusive Offene-Posten-Liste und Freigabebereich.",
      skills: ["Bankabstimmung", "Excel-Struktur", "Prüfpfad"],
      image: sampleImages.bankReconciliation,
    },
    {
      title: "Rechnungsverfolgungsliste",
      description: "Kreditoren-/Debitoren-Übersicht vom Rechnungseingang bis zur Zahlung, mit Fälligkeitswarnungen und Freigabestatus — vollständig auf Beispieldaten aufgebaut.",
      skills: ["Rechnungsmanagement", "Bedingte Formatierung", "Prozessdesign"],
      image: sampleImages.invoiceTracking,
    },
    {
      title: "Monatlicher Kostenbericht",
      description: "Managementtaugliche Kostenübersicht nach Kostenstelle und Kategorie, mit Monatsvergleich und kurzer Abweichungskommentierung auf fiktiven Zahlen.",
      skills: ["Excel-Reporting", "Pivot-Tabellen", "Management-Reporting"],
      image: sampleImages.monthlyExpense,
    },
    {
      title: "Debitoren-Altersstruktur (AR Aging)",
      description: "Altersstrukturanalyse mit Beispiel-Forderungen in den Klassen 0–30, 31–60, 61–90 und 90+ Tage, inklusive priorisierter Liste für das Mahnwesen.",
      skills: ["Debitorenbuchhaltung", "Altersstrukturanalyse", "Risikobewusstsein"],
      image: sampleImages.arAging,
    },
    {
      title: "Plan-Ist-Vergleich",
      description: "Quartalsweiser Plan-Ist-Vergleich mit Abweichungsquoten, Ampel-Indikatoren und einer einseitigen Zusammenfassung für das Management — ausschließlich Beispieldaten.",
      skills: ["Plan-Ist-Analyse", "Abweichungsanalyse", "Datenvisualisierung"],
      image: sampleImages.budgetVsActual,
    },
  ],
  workSamplesNote:
    "Alle Vorschauen basieren auf fiktiven Beispieldaten und zeigen Arbeitsmethoden, kein vertrauliches Material.",
  tools: [
    { name: "Excel", level: "Advanced" },
    { name: "Pivot-Tabellen", level: "Advanced" },
    { name: "XVERWEIS / SVERWEIS", level: "Advanced" },
    { name: "Power Query", level: "Proficient" },
    { name: "Google Sheets", level: "Proficient" },
    { name: "DATEV", level: "Familiarity" },
    { name: "SAP", level: "Familiarity" },
    { name: "Oracle / NetSuite", level: "Familiarity" },
    { name: "SQL-Grundlagen", level: "Familiarity" },
  ],
  toolLevelLabels: {
    Advanced: "Fortgeschritten",
    Proficient: "Sicher",
    Familiarity: "Grundkenntnisse",
  },
  toolsNote:
    "Die Einstufungen sind bewusst ehrlich gehalten: „Grundkenntnisse“ kennzeichnet Systeme, die in begleitetem oder begrenztem Umfang genutzt wurden — nicht Expertenniveau.",
  certifications: [
    { title: "Grundlagen der Buchhaltung", issuer: "Beispiel-Institut für Finanzen (Platzhalter)", year: "2022" },
    { title: "Excel für Finanzfachleute", issuer: "Beispiel-Online-Akademie (Platzhalter)", year: "2023" },
    { title: "Grundlagen der Finanzberichterstattung", issuer: "Beispiel-Weiterbildungszentrum (Platzhalter)", year: "2024" },
    { title: "Deutsche / Englische Geschäftskommunikation", issuer: "Beispiel-Sprachinstitut (Platzhalter)", year: "2023" },
  ],
  languages: [
    { name: "Chinesisch (Mandarin)", level: "Muttersprache", detail: "Geschäftskorrespondenz und Lieferantenkommunikation." },
    { name: "Englisch", level: "Fließend (C1, Platzhalter)", detail: "Tägliche Arbeitssprache im Reporting und in der internationalen Abstimmung." },
    { name: "Deutsch", level: "Berufliche Kompetenz (B2, Platzhalter)", detail: "Arbeitssprache für interne Prozesse und den deutschen Buchhaltungskontext." },
  ],
  contactLabels: { email: "E-Mail", linkedin: "LinkedIn" },
  disclaimer: "Dieser Prototyp verwendet ausschließlich fiktive Inhalte und Beispieldaten.",
  footerNote:
    "Keine Cookies, kein Tracking, keine Analyse-Tools. Diese Seite ist ein statischer Prototyp mit fiktiven Inhalten und Beispieldaten.",
};

/* ----------------------------- Chinese ----------------------------- */

const zh: SiteContent = {
  profile: {
    name: "张卓超",
    title: "财务与会计专员",
    tagline:
      "在应付应收、银行对账与月结支持方面提供可靠的财务运营——基于在中国与德国跨国企业的四年工作经验。",
    location: "德国 科隆",
  },
  nav: {
    summary: "职业摘要",
    experience: "工作经历",
    workSamples: "作品样例",
    contact: "联系方式",
  },
  hero: { downloadResume: "下载简历", contact: "联系我" },
  sections: {
    summary: { eyebrow: "个人概况", title: "职业摘要" },
    competencies: { eyebrow: "专业能力", title: "核心能力" },
    experience: { eyebrow: "职业轨迹", title: "工作经历" },
    education: { eyebrow: "学术背景", title: "教育背景" },
    workSamples: { eyebrow: "作品集", title: "财务作品样例" },
    tools: { eyebrow: "工具箱", title: "工具与系统" },
    certifications: { eyebrow: "资质认证", title: "证书与培训" },
    languages: { eyebrow: "沟通能力", title: "语言能力" },
    contact: { eyebrow: "取得联系", title: "联系方式" },
  },
  summaryParagraphs: [
    "我是一名财务与会计专员，拥有四年在中国与德国跨国企业环境下的专业工作经验，目前常驻科隆。",
    "我的核心工作覆盖应付与应收账款、发票管理、银行对账以及月结支持，始终把数据准确性和流程文档的完备性放在第一位。",
    "我擅长用 Excel 制作可直接提交管理层的报表——从费用汇总到预算执行差异分析——并以每一分钱都能对平为职业自豪感。",
    "我在中国完成会计学本科、在德国完成金融硕士学业，能够自如地在中文、英文、德文三种商务语境下工作；对我而言，合规与内控意识是每天的工作习惯，而不是清单上的一个勾选项。",
  ],
  competencies: [
    { title: "财务报表", description: "编制准确、结构清晰的月度及专项报表，供管理层审阅。" },
    { title: "发票管理", description: "对进项与销项发票进行全生命周期的录入、审核与跟踪。" },
    { title: "应付账款", description: "供应商发票审核、付款批次准备与供应商对账。" },
    { title: "应收账款", description: "客户开票、回款核销与有条理的催收跟进。" },
    { title: "银行对账", description: "将银行流水与总账逐笔勾稽，有条不紊地清理未达账项。" },
    { title: "月结支持", description: "计提支持、科目清理与按时交付的月结清单。" },
    { title: "Excel 报表", description: "运用数据透视表、查找函数与 Power Query 搭建干净、可复用的报表流程。" },
    { title: "预算执行分析", description: "跟踪预算与实际的差异，并用清晰的注释解释偏差原因。" },
    { title: "流程文档", description: "编写分步骤的操作手册，让财务流程经得起任何交接。" },
    { title: "数据准确与合规", description: "四眼原则、可审计的记录留痕，以及对内控制度的一贯遵循。" },
  ],
  experiences: [
    {
      role: "财务与会计专员",
      company: "Nordwind Consumer Goods GmbH",
      companyNote: "虚构公司",
      location: "德国 科隆",
      period: "2024年10月 – 至今",
      highlights: [
        "每月在 ERP 系统中处理约 400 张进销项发票，有记录的差错率保持在百分之一以下。",
        "每周对三个公司账户执行银行对账，并在月结截止日前完成未达账项的清理。",
        "通过计提准备、关联公司余额确认及负责所分配科目的月结清单，支持月度结账工作。",
        "用 Power Query 重建了团队的发票跟踪工作簿，使每周应付状态报告的人工准备时间减少约三分之一。",
        "担任财务团队对中文供应商的联络人，以中、英、德三语澄清发票与付款问题。",
      ],
    },
    {
      role: "财务运营实习生（Werkstudentin）",
      company: "Albers & Sohn Logistik AG",
      companyNote: "虚构公司",
      location: "德国 科隆",
      period: "2023年3月 – 2024年8月",
      highlights: [
        "硕士在读期间支持应付账款团队的发票录入、三单匹配与主数据维护。",
        "为约 120 名员工编制月度差旅费用汇总，并标记政策偏差项供复核。",
        "通过校验与清洗约 800 个供应商主数据，协助完成向新 ERP 模块的数据迁移。",
      ],
    },
    {
      role: "应付账款会计",
      company: "Meridian Pacific Trading Co., Ltd.",
      companyNote: "虚构公司",
      location: "中国 上海",
      period: "2019年7月 – 2021年8月",
      highlights: [
        "独立负责某国际集团贸易子公司的全流程应付账款工作，涵盖发票审核、入账与付款批次准备。",
        "每季度与供应商对账并清理长期挂账的未达账项，使逾期头寸持续保持在低位。",
        "编制月度费用报表，并参与两个成本中心的预算执行差异复盘。",
        "用中英双语编写应付流程操作手册，成为团队新成员入职培训的标准材料。",
      ],
    },
  ],
  education: [
    {
      degree: "金融与会计硕士（M.Sc.）",
      institution: "Westfalia University of Applied Sciences",
      location: "德国 科隆",
      period: "2021 – 2023",
      note: "虚构院校",
    },
    {
      degree: "会计学本科（管理学学士）",
      institution: "Jiangnan Modern University",
      location: "中国 上海",
      period: "2015 – 2019",
      note: "虚构院校",
    },
  ],
  workSamples: [
    {
      title: "银行对账模板",
      description: "结构化的月度对账工作簿，将样例银行流水与总账逐笔勾稽，附未达账项台账与签核区。",
      skills: ["银行对账", "Excel 结构设计", "审计留痕"],
      image: sampleImages.bankReconciliation,
    },
    {
      title: "发票跟踪表",
      description: "覆盖发票从接收到付款全流程状态的应付/应收跟踪表，含到期日预警与审批阶段列——全部基于样例数据搭建。",
      skills: ["发票管理", "条件格式", "流程设计"],
      image: sampleImages.invoiceTracking,
    },
    {
      title: "月度费用报表",
      description: "按成本中心与费用类别汇总、可直接提交管理层的费用报表，含环比对比与基于虚构数字的简短差异注释。",
      skills: ["Excel 报表", "数据透视表", "管理层报告"],
      image: sampleImages.monthlyExpense,
    },
    {
      title: "应收账款账龄报告",
      description: "将样例应收款按 0–30、31–60、61–90 与 90 天以上分档的账龄分析，并附按优先级排序的催收跟进清单。",
      skills: ["应收账款", "账龄分析", "风险意识"],
      image: sampleImages.arAging,
    },
    {
      title: "预算执行差异分析",
      description: "季度预算与实际对比，含差异百分比、红黄绿灯指示及供管理层阅读的一页式总结——全部为样例数据。",
      skills: ["预算执行分析", "差异分析", "数据可视化"],
      image: sampleImages.budgetVsActual,
    },
  ],
  workSamplesNote: "以下所有预览均基于虚构样例数据，展示的是工作方法，而非任何保密材料。",
  tools: [
    { name: "Excel", level: "Advanced" },
    { name: "数据透视表", level: "Advanced" },
    { name: "XLOOKUP / VLOOKUP", level: "Advanced" },
    { name: "Power Query", level: "Proficient" },
    { name: "Google Sheets", level: "Proficient" },
    { name: "DATEV", level: "Familiarity" },
    { name: "SAP", level: "Familiarity" },
    { name: "Oracle / NetSuite", level: "Familiarity" },
    { name: "SQL 基础", level: "Familiarity" },
  ],
  toolLevelLabels: {
    Advanced: "熟练",
    Proficient: "良好",
    Familiarity: "了解",
  },
  toolsNote: "熟练度标注刻意保持诚实：「了解」表示仅在指导下或有限范围内使用过的系统，而非专家水平。",
  certifications: [
    { title: "会计基础", issuer: "示例财务学院（占位）", year: "2022" },
    { title: "财务人员 Excel 进阶", issuer: "示例在线学院（占位）", year: "2023" },
    { title: "财务报表精要", issuer: "示例职业培训中心（占位）", year: "2024" },
    { title: "德语 / 英语商务沟通", issuer: "示例语言学院（占位）", year: "2023" },
  ],
  languages: [
    { name: "中文（普通话）", level: "母语", detail: "商务函件往来与供应商沟通。" },
    { name: "英语", level: "流利（C1，占位）", detail: "报表编制与国际协作中的日常工作语言。" },
    { name: "德语", level: "职业工作水平（B2，占位）", detail: "内部流程与德国会计语境下的工作语言。" },
  ],
  contactLabels: { email: "邮箱", linkedin: "领英" },
  disclaimer: "本网页原型仅使用虚构内容与样例数据。",
  footerNote: "无 Cookie、无追踪、无统计分析。本页面为静态原型，仅包含虚构内容与样例数据。",
};

/* ----------------------------- Export ----------------------------- */

export const content: Record<Locale, SiteContent> = { en, de, zh };
