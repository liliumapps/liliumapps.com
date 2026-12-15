// The studio site, drawn by the shared theme (liliumapps/lilium-web). The app
// list is the theme's `projects` (lilium-web/src/apps.ts), shared with every
// app site's footer.
import { defineSite, projects, studio } from "@liliumapps/web/config"

const listed = projects.filter(p => p.listed)
const appLine = (p: (typeof projects)[number]) => {
  const links = [p.url && `[website](${p.url}/)`, p.store && `[Google Play](${p.store})`].filter(Boolean)
  return `- ${p.name} (${p.platforms.join(", ")}; ${p.status}): ${p.summary}${links.length ? ` ${links.join(", ")}` : ""}`
}

export default defineSite({
  kind: "studio",
  name: "Lilium Apps",
  tagline: studio.tagline,
  description: studio.tagline,
  url: studio.url,
  utmSource: "liliumapps_site",
  brand: { seed: "#7c4dff" },
  logo: { src: "/logo.svg", width: 140, height: 30 },
  nav: [
    { label: "Apps", href: "/#apps" },
    { label: "About", href: "/#about" },
  ],
  cta: { label: "Contact", href: "/#contact" },
  ogImage: { width: 1200, height: 630 },
  googlePlay: studio.developerPage,
  groups: {
    news: { title: "News", intro: "News from Lilium Apps: new apps, and what we're working on." },
  },
  llms: {
    about: "is a small, independent software studio.",
    sections: [{ title: "Apps", items: listed.filter(p => p.store).map(appLine) }],
  },
})
