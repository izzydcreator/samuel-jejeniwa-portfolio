# Image placeholders

The portfolio config currently points to selected Unsplash CDN images for the visual demo. These local SVG files are labelled placeholders that can be used as temporary replacements or fallbacks.

- `profile-placeholder.svg` — replace with your own photo at `/images/profile.jpg` and update `personal.photo` in `src/config/portfolio.ts`.
- `project-placeholder.svg` — sample thumbnail; replace with approved project stills and update each project's `image` path in the config.

For a dependable static build, keep local assets under `/public/images` and use root-relative paths such as `/images/profile.jpg`.
