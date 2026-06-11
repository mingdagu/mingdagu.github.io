# Image Placeholders / 图片占位说明

This folder is intentionally shipped **without** image files. The website
degrades gracefully: wherever an image is missing, an elegant styled
placeholder is rendered instead (monogram for the portrait, document motif
for work-sample previews), so the page never shows a broken-image icon.

To activate real images, generate them with the prompts in
`AI_IMAGE_PROMPTS.md` (project root) and save them here under **exactly**
these filenames:

| Filename | Used by |
| --- | --- |
| `executive-portrait.jpg` | Hero section portrait (4:5 ratio recommended) |
| `bank-reconciliation-preview.jpg` | Work sample card (16:10 ratio recommended) |
| `invoice-tracking-preview.jpg` | Work sample card (16:10) |
| `monthly-expense-preview.jpg` | Work sample card (16:10) |
| `ar-aging-preview.jpg` | Work sample card (16:10) |
| `budget-vs-actual-preview.jpg` | Work sample card (16:10) |

No code changes are needed — drop the files in and refresh the page.
If you prefer different filenames, update the paths in `src/data/profile.ts`.
