# Samia Jannat — Brand & Digital Marketing Portfolio

Mobile-first personal portfolio built with **Next.js (App Router, TypeScript)** and **Tailwind CSS**, deploy-ready for **Vercel**.

## Project Structure

- `data/content.ts` — Single source of truth for all copy, featured case competition details, experience timeline, skills, certifications, education, and contact links.
- `public/cv.pdf` — Resume PDF served by the **Download CV** buttons.
- `public/samia-dp.jpg` — Hero portrait, favicon (`app/icon.tsx`, `app/apple-icon.tsx`), and Open Graph image source.
- `public/dacoit-champion.jpg` — Championship trophy photo featured in the Dacoit of Excellence 3.0 section.
- `app/layout.tsx` — Root layout, Google Fonts (`Anton` + `DM Sans`), SEO metadata, and JSON-LD `Person` schema.
- `app/opengraph-image.tsx` — Generates the `1200×630` Open Graph preview image using `public/samia-dp.jpg` on a bold pink canvas.
- `app/icon.tsx` & `app/apple-icon.tsx` — Generates the browser favicon and Apple touch icon from `public/samia-dp.jpg`.
- `components/` — Modular, accessible UI sections (`Hero`, `BrandMarquee`, `FeaturedCase`, `ExperienceTimeline`, `SkillsSection`, `CredentialsSection`, `ContactSection`, `MobileActionBar`, `Navbar`, `Footer`).

## Editing Content

All copy lives in [`data/content.ts`](./data/content.ts).

1. Open `data/content.ts` and edit any section (`hero`, `marqueeBrands`, `featuredCase`, `experience`, `skills`, `certifications`, `languages`, `education`, `contact`).
2. Update `seo.siteUrl` in `data/content.ts` to match your live Vercel or custom domain before deploying so canonical Open Graph and JSON-LD URLs point to your production URL.
3. To replace your resume, portrait photo, or trophy image, overwrite `public/cv.pdf`, `public/samia-dp.jpg`, or `public/dacoit-champion.jpg` keeping the exact same filenames.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default **Next.js** framework preset (no extra environment variables required) and click **Deploy**.
4. After deployment, update `seo.siteUrl` in `data/content.ts` with your assigned `.vercel.app` or custom domain and push to redeploy.
