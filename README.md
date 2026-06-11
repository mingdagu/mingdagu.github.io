# Finance Portfolio — 高端财务求职个人主页（样品）

A premium one-page portfolio / online CV prototype for a finance & accounting
job seeker, styled after Fortune-500 executive personal pages but with honest,
junior/mid-level content. **All names, companies, schools, certificates and
figures are fictional sample data.**

- **Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · static data only
- **No** backend, database, login, CMS, paid APIs, external requests or environment variables.

---

## 1. 如何安装 (Install)

Requires Node.js 18.18+ (20+ recommended).

```bash
cd finance-portfolio
npm install
```

## 2. 如何本地运行 (Run locally)

```bash
npm run dev
```

Open <http://localhost:3000>. For a production build:

```bash
npm run build
npm run start
```

## 3. 如何修改内容 (Edit content)

**Every word on the page lives in one file:** [`src/data/profile.ts`](src/data/profile.ts).

It exports nine typed content blocks — `profile`, `summary`, `competencies`,
`experiences`, `education`, `workSamples`, `tools`, `certifications`,
`languages`, plus `contact` and `footerNote`. Edit the strings, save, and the
dev server hot-reloads. TypeScript types at the top of the file tell you
exactly which fields each block expects; no component file needs touching.

Common edits:

| What you want to change | Where |
| --- | --- |
| Name / headline / tagline / city | `profile` |
| Summary paragraphs | `summary.paragraphs` |
| Jobs and bullet points | `experiences` |
| Tool proficiency labels | `tools` (levels: `Advanced` / `Proficient` / `Familiarity`) |
| Email / LinkedIn | `contact` |

## 4. 如何替换图片 (Replace images)

The repo ships **without** image files on purpose — missing images degrade
gracefully into styled placeholders, so the site looks complete either way.

1. Generate images using the prompts in [`AI_IMAGE_PROMPTS.md`](AI_IMAGE_PROMPTS.md)
   (or use your own photos/screenshots of sample data).
2. Save them into `public/images/` with **exactly** these names:
   `executive-portrait.jpg`, `bank-reconciliation-preview.jpg`,
   `invoice-tracking-preview.jpg`, `monthly-expense-preview.jpg`,
   `ar-aging-preview.jpg`, `budget-vs-actual-preview.jpg`.
3. Refresh — no code changes needed. (Different filenames? Update the paths
   in `src/data/profile.ts`.)

Recommended ratios: portrait 4:5, previews 16:10.

## 5. 如何替换简历 PDF (Replace the resume PDF)

Overwrite [`public/resume-placeholder.pdf`](public/resume-placeholder.pdf)
with the real résumé, keeping the same filename — or use a new filename and
update `profile.resumeUrl` in `src/data/profile.ts`. The hero's
**Download Resume** button serves whatever that path points to.

## 6. 如何部署到 Vercel (Deploy)

No configuration is required — Vercel auto-detects Next.js.

**Via GitHub (recommended):**

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repo.
3. Accept the detected defaults and click **Deploy**. You get a permanent
   `https://<project>.vercel.app` URL; every future `git push` redeploys.

**Via CLI:** `npm i -g vercel && vercel` from this folder, then follow the prompts.

## 7. 隐私注意事项 (Privacy notes)

- All current content is **fictional**. Before real use, replace every
  placeholder deliberately — don't let a fictional employer name slip into a
  real application.
- `src/app/layout.tsx` currently sets `robots: noindex` so the demo stays out
  of search engines. **Remove that block when going live** with real content.
- A public URL is public: only publish what you would hand to any recruiter.
  Consider omitting phone number and street address; email + LinkedIn suffice.
- The site sets no cookies and runs no analytics or external requests —
  GDPR-friendly by construction. If you later add analytics, you may need a
  consent banner and a privacy policy (especially for the German market).
- Work samples must always be rebuilt from sample data — never screenshot a
  real employer's files.

## 8. 未来升级路线：CMS / 后台管理 (Future CMS upgrade)

The single-source-of-content design makes upgrades incremental:

1. **Step 1 — keep static, externalise content:** move `profile.ts` data into
   a `content.json` or MDX files; same components, easier non-technical edits.
2. **Step 2 — headless CMS:** connect a free-tier headless CMS (e.g. Sanity,
   Contentful, Strapi or Payload). Replace the static imports in
   `src/app/page.tsx` with a typed fetch at build time (`generateStaticParams`
   / ISR). The `Profile`/`ExperienceItem`/`WorkSample` interfaces in
   `src/data/profile.ts` become your CMS schema blueprint.
3. **Step 3 — admin & extras:** add a protected admin route or use the CMS's
   own editing UI; optional extras like a contact form (serverless action +
   email service), multi-language (next-intl, useful for German/English), or
   a blog section for finance-process write-ups.

Because all components consume typed data rather than hard-coded text, none
of these steps require redesigning the UI.

---

**Disclaimer:** This prototype uses fictional content and sample data only.
