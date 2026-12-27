// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

// The org Pages site is served at the root, so no `base` is needed. When a
// custom domain arrives, change `site` and add a CNAME file — nothing else.
const site = 'https://codeforfire.github.io'

const ORG = 'https://github.com/CodeForFire'
const LAGEBUCH = `${ORG}/lagebuch`
const FWASSIST = `${ORG}/FwAssist`
const FREIZEICHEN = `${ORG}/freizeichen`

/**
 * Developer-facing and English: linked, never copied.
 * @param {Array<[label: string, link: string]>} items
 */
const github = (items) => ({
  label: 'Auf GitHub',
  collapsed: true,
  items: items.map(([label, link]) => ({ label, link, attrs: { target: '_blank' } })),
})

export default defineConfig({
  site,
  // Lagebuch used to live at the root. Releases, the app's README and people's
  // bookmarks still point at the old addresses, so keep them working.
  redirects: {
    '/download/': '/lagebuch/download/',
    '/probefahrt/': '/lagebuch/probefahrt/',
    '/rundgang/': '/lagebuch/rundgang/',
    '/vergleich/': '/lagebuch/vergleich/',
    '/datenschutz/': '/lagebuch/datenschutz/',
  },
  integrations: [
    starlight({
      title: 'CodeForFire',
      description:
        'Offline-Werkzeuge für die Feuerwehr — Lagebuch für den ELW, FwAssist für die Hosentasche, Freizeichen zum Wählen per Klick. Open Source, ohne Cloud, ohne Abo.',
      // Monolingual German: Starlight ships German UI strings, so search,
      // navigation and "Auf dieser Seite" need no further configuration.
      locales: {
        root: { label: 'Deutsch', lang: 'de' },
      },
      // Decorative: the name stands next to it.
      logo: { dark: './src/brand/helmet-on-dark.svg', light: './src/brand/helmet-on-light.svg', alt: '' },
      favicon: '/favicon.ico',
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}/preview.png` } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'CodeForFire – Lagebuch, FwAssist und Freizeichen' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ],
      customCss: ['./src/brand/brand.css', './src/styles/custom.css'],
      social: [{ icon: 'github', label: 'GitHub', href: ORG }],
      routeMiddleware: './src/pagination.ts',
      sidebar: [
        {
          label: 'Lagebuch',
          items: [
            { label: 'Start', slug: 'lagebuch' },
            { label: 'Probefahrt in 5 Minuten', slug: 'lagebuch/probefahrt' },
            { label: 'Rundgang durch einen Einsatz', slug: 'lagebuch/rundgang' },
            { label: 'Herunterladen und installieren', slug: 'lagebuch/download' },
            { label: 'Lagebuch im Vergleich', slug: 'lagebuch/vergleich' },
            { label: 'Datenschutz und Sicherheit', slug: 'lagebuch/datenschutz' },
            github([
              ['Quellcode', LAGEBUCH],
              ['Releases', `${LAGEBUCH}/releases`],
              ['Roadmap', `${LAGEBUCH}/blob/main/ROADMAP.md`],
              ['Changelog', `${LAGEBUCH}/blob/main/CHANGELOG.md`],
              ['Fragen & Antworten', `${LAGEBUCH}/discussions`],
              ['Mitmachen', `${LAGEBUCH}/blob/main/CONTRIBUTING.md`],
            ]),
          ],
        },
        {
          label: 'FwAssist',
          items: [
            { label: 'Start', slug: 'fwassist' },
            { label: 'Datenschutzerklärung', slug: 'fwassist/datenschutz' },
            github([
              ['Quellcode', FWASSIST],
              ['Releases', `${FWASSIST}/releases`],
              ['Changelog', `${FWASSIST}/blob/main/CHANGELOG.md`],
              ['Ideen', `${FWASSIST}/discussions/categories/ideen`],
              ['Fragen & Antworten', `${FWASSIST}/discussions`],
            ]),
          ],
        },
        {
          label: 'Freizeichen',
          items: [
            { label: 'Start', slug: 'freizeichen' },
            github([
              ['Quellcode', FREIZEICHEN],
              ['Releases', `${FREIZEICHEN}/releases`],
              ['Getestete Geräte', `${FREIZEICHEN}/blob/main/docs/geraete.md`],
              ['Fragen & Antworten', `${FREIZEICHEN}/discussions`],
            ]),
          ],
        },
      ],
      editLink: undefined,
      lastUpdated: false,
    }),
  ],
})
