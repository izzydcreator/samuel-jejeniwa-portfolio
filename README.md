# Samuel Jejeniwa — Creative Portfolio

A responsive, single-page creative portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide React and `next-themes`. It is configured for static export and does not require a database or application server.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To create the production static export:

```bash
npm run build
```

Next.js writes the export to `out/` because `output: "export"` is enabled in `next.config.ts`.

## Edit the portfolio

All public portfolio content is centralised in **`src/config/portfolio.ts`**. The page, navigation, contact form, footer and SEO metadata read from this typed configuration.

1. Open `src/config/portfolio.ts`.
2. Update `personal.name`, `tagline`, `bio`, `about`, `location`, `availability`, `currentFocus` and `email`.
3. Add your public profile links under `social.github`, `social.linkedin` and `social.twitter`. Leave a URL empty to hide that social link.
4. Add, remove or edit project objects in `projects`. `demoUrl` and `repoUrl` are optional; an empty URL is shown as a note rather than a broken link.
5. Update the grouped `skills` and `experience` entries.
6. Set `contact.formEndpoint` to your Formspree endpoint. Until a real endpoint is supplied, the form uses the visitor's email application via a `mailto:` fallback.
7. Change `theme.accentColor` and `theme.accentSoft` to rebrand the interface. `accentColor` becomes the global `--accent` CSS variable.

## Swap images

- Replace `public/images/profile-placeholder.svg` with your own portrait saved as `public/images/profile.jpg`, then set `personal.photo` to `/images/profile.jpg`.
- Replace the `image` values on project objects with local paths such as `/images/project-01.jpg`.
- Keep image descriptions in `imageAlt` and the profile image alt text accurate. Do not publish placeholder imagery as a representation of yourself or as proof of client work.
- The demo currently uses selected Unsplash CDN image URLs for the hero and sample project cards. They are visual placeholders, not a claim that the pictured people or products are your work. For a fully self-contained deployment, download appropriately licensed images into `public/images` and change the config paths to local files.

## Résumé

Place your current PDF at `public/resume.pdf`. The About section's résumé link points to `/resume.pdf`.

## Contact form

The form validates name, email and message in the browser. To enable direct form submission, replace `https://formspree.io/f/YOUR_ID` in `contact.formEndpoint` with your real Formspree endpoint. With the placeholder endpoint still present, the form opens a pre-filled `mailto:` message instead.

## Theme and accessibility

- Light/dark theme preference defaults to the operating system and persists through `next-themes`.
- Animations use Framer Motion and respect `prefers-reduced-motion`.
- Navigation is keyboard accessible, uses semantic landmarks, and highlights the section currently in view.
- Images have descriptive alternative text; icon-only controls have accessible labels; visible focus rings are provided.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Keep the detected Next.js framework settings. The project is already configured with `npm run build` and static export.
4. Deploy. No environment variables are required for the static site.
5. Add a custom domain in Vercel project settings if needed, then update the canonical URL in `src/app/layout.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts`.

## Placeholder and content accuracy notes

- TODO markers in `src/config/portfolio.ts` identify details to review or replace before treating the site as a final public CV.
- Project cards intentionally do not invent live demo or repository URLs. Add only approved work and working links.
- The contact email and account link are starter values; confirm they are the preferred public details before sharing widely.
