# Agent notes

This site is drawn by the shared theme, `../lilium-web` (read its README.md).
Here you change configuration and content, never layout or CSS.

- **Build and check:** `npm install`, then `npm run check`; it must pass.
- **Apps:** edit `../lilium-web/src/apps.ts`, not this site. Every app site's
  footer uses the same list, so build and check those sites too.
- **Icons in `public/`** come from `branding` (`npm run build` there); don't
  hand-edit them.
- **News:** `src/content/blog/<slug>.md` with `groups: [news]`; the blog
  appears once there's an article (restart `npm run dev` after the first one).
- Pushing `main` deploys to GitHub Pages. Pushing needs approval.
