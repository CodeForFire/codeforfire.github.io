// Reads the built site in dist/, so run `npm run build` first.

import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = (path) => join(root, 'dist', path)

/** The HTML of a page, by its address. */
const page = (address) => readFileSync(dist(join(address, 'index.html')), 'utf8')

/** All CSS of the built site, without white space or quotes. */
function css() {
  const files = readdirSync(dist('.'), { recursive: true })
  const sheets = files.filter((f) => f.endsWith('.css') && !f.startsWith('pagefind'))
  const inline = files
    .filter((f) => f.endsWith('.html'))
    .flatMap((f) => [...readFileSync(dist(f), 'utf8').matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map((m) => m[1]))
  return [...sheets.map((f) => readFileSync(dist(f), 'utf8')), ...inline].join('\n').replace(/[\s'"]/g, '')
}

test('brand fonts are used', () => {
  const all = css()
  assert.match(all, /--sl-font:var\(--cff-font-body\)/)
  assert.match(all, /@font-face\{[^}]*font-family:Oswald/)
})

test('the old reds are gone', () => {
  assert.doesNotMatch(css(), /#c0261d|#b3231a|#f3b3ae/i)
})

test('code has no ligatures, which would turn ">-" into an arrow', () => {
  assert.match(css(), /code,pre,kbd,\.expressive-code\*\{font-variant-ligatures:none/)
})

test('printing keeps the light colours', () => {
  // The brand's colours follow the theme. In print they would put dark areas behind dark text.
  const withoutScreen = (source) => {
    let rest = source
    for (let at; (at = rest.indexOf('@media screen')) >= 0; ) {
      let end = rest.indexOf('{', at) + 1
      for (let depth = 1; depth > 0; end++) depth += { '{': 1, '}': -1 }[rest[end]] ?? 0
      rest = rest.slice(0, at) + rest.slice(end)
    }
    return rest
  }
  for (const file of ['src/styles/custom.css', 'src/components/ProductCard.astro']) {
    const elsewhere = withoutScreen(readFileSync(join(root, file), 'utf8'))
    assert.doesNotMatch(elsewhere, /background(-color)?: var\(--cff-/, file)
    assert.doesNotMatch(elsewhere, /--sl-color-(?!accent: var\(--cff-signal-deep\))[\w-]+: var\(--cff-/, file)
  }
})

test('the header shows the helmet and the name', () => {
  const title = page('/').match(/<a[^>]*class="site-title[^>]*>.*?<\/a>/s)?.[0] ?? ''
  assert.match(title, /helmet-on-dark/)
  assert.match(title, /helmet-on-light/)
  assert.match(title, /CodeForFire/)
})

test('the browser tab shows the helmet', () => {
  for (const icon of ['/favicon.ico', '/apple-touch-icon.png']) {
    assert.ok(page('/').includes(`href="${icon}"`), icon)
    assert.ok(existsSync(dist(icon)), icon)
  }
})

test('text has enough contrast', () => {
  const brand = readFileSync(join(root, 'src/brand/brand.css'), 'utf8')
  const colours = (block) =>
    Object.fromEntries([...block.matchAll(/--cff-([\w-]+): (#[0-9A-F]{6});/gi)].map((m) => [m[1], m[2]]))
  const [first, second] = brand.split(":root[data-theme='light']")
  const dark = colours(first)
  const light = { ...dark, ...colours(second) }

  const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const contrast = (a, b) => {
    const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
    return (high + 0.05) / (low + 0.05)
  }

  const pairs = [
    [dark, 'signal', 'app-bg'], [dark, 'signal', 'surface'], [dark, 'incoming', 'surface-raised'],
    [dark, 'text-muted', 'surface'], [dark, 'amber', 'amber-wash'],
    [light, 'signal', 'app-bg'], [light, 'signal', 'surface'], [light, 'incoming', 'app-bg'],
    [light, 'text-muted', 'surface'], [light, 'amber-deep', 'amber-wash'],
  ]
  for (const [theme, text, ground] of pairs) {
    const ratio = contrast(theme[text], theme[ground])
    assert.ok(ratio >= 4.5, `${theme === dark ? 'dark' : 'light'}: ${text} on ${ground} is ${ratio.toFixed(2)}`)
  }
  for (const theme of [dark, light]) assert.ok(contrast('#FFFFFF', theme['signal-button']) >= 4.5)
})

test('the apps show their own icons', () => {
  assert.match(page('/'), /lagebuch-icon-small/)
  assert.match(page('/'), /fwassist-icon/)
  assert.match(page('/lagebuch/'), /lagebuch-icon/)
  for (const address of ['/', '/lagebuch/']) assert.doesNotMatch(page(address), /lagebuch-logo/, address)
})

test('the landing page shows the badge', () => {
  assert.match(page('/'), /helmet-badge/)
})

test('the old addresses redirect', () => {
  for (const name of ['download', 'probefahrt', 'rundgang', 'vergleich', 'datenschutz']) {
    assert.ok(page(`/${name}/`).includes(`/lagebuch/${name}/`), name)
  }
})

test('red text is the red made for text', () => {
  // --rg-red is meant for areas and lines: as text it is too faint on dark ground.
  const tour = readFileSync(join(root, 'src/components/Rundgang.astro'), 'utf8')
  assert.doesNotMatch(tour, /^\s*color: var\(--rg-red\)/m)
  // A link that holds code is red on the ground of the code.
  assert.match(css(), /--sl-color-bg-inline-code:var\(--cff-surface\)/)
})

test('keyboard focus looks the same everywhere', () => {
  const tour = readFileSync(join(root, 'src/components/Rundgang.astro'), 'utf8')
  const rules = [...tour.matchAll(/([^{};]*:focus-visible[^{]*)\{([^}]*)\}/g)]
  for (const part of ['.rg-marker', '.rg-btn', '.rg-notes a', '.rg-phase a']) {
    const own = rules.filter(([, selectors]) => selectors.includes(`${part}:focus-visible`))
    assert.ok(own.some(([, , body]) => body.includes('outline: 3px solid var(--cff-focus)')), part)
  }
  for (const [, , body] of rules) assert.doesNotMatch(body, /outline(-style|-width)?:\s*(none|0)/)
  assert.match(css(), /:focus-visible\{outline:2pxsolidvar\(--cff-focus\)/)
  // Starlight moves the ring inside where an element touches the edge; do not override that.
  assert.doesNotMatch(readFileSync(join(root, 'src/styles/custom.css'), 'utf8'), /outline-offset/)
})

test('the landing page shows all three apps', () => {
  const names = [...page('/').matchAll(/<article class="product[^>]*>.*?<h2[^>]*>([^<]*)<\/h2>/gs)].map((m) => m[1])
  assert.deepEqual(names, ['Lagebuch', 'FwAssist', 'Freizeichen'])
  assert.match(page('/'), /Was alle gemeinsam haben/)
  assert.doesNotMatch(page('/'), /\b[Bb]eide\b/)
  // Freizeichen only dials numbers that a program offers as a link, and the phone needs its line.
  for (const address of ['/', '/freizeichen/']) assert.doesNotMatch(page(address), /jedem anderen Programm/, address)
  assert.match(page('/'), /das Telefon braucht seine Leitung/)
})

test('Freizeichen has a complete page', () => {
  const html = page('/freizeichen/')
  const headings = [...html.matchAll(/<h2 id="[^"]*">([^<]*)</g)].map((m) => m[1])
  for (const heading of ['So funktioniert es', 'Voraussetzungen', 'Installation', 'Einrichten', 'Sicherheit', 'Fehlerbehebung', 'Datenschutz', 'Mitmachen']) {
    assert.ok(headings.includes(heading), heading)
  }
  assert.match(html, /CodeForFire\/freizeichen\/releases/)
  // A download can be checked on every system the app runs on.
  for (const tool of ['sha256sum', 'shasum', 'certutil']) assert.ok(html.includes(tool), tool)
  // The commands also succeed when only another file from the list was checked.
  assert.match(html, /hinter dem Namen des Pakets[^<]*OK/)
  // Starlight would lead on to the neighbours in the sidebar, which are links to GitHub.
  assert.doesNotMatch(html, /rel="(prev|next)"/)
  assert.match(html, /freizeichen\/blob\/main\/PRIVACY\.md/)
  const text = html.slice(html.indexOf('class="sl-markdown-content"'))
  const images = text.match(/<img[^>]*>/g) ?? []
  assert.ok(images.length >= 3)
  for (const image of images) assert.match(image, /alt="[^"]+"/)
})

test('the sidebar lists Freizeichen', () => {
  assert.match(page('/lagebuch/download/'), /href="\/freizeichen\/"/)
})

test('the link preview shows all three apps', () => {
  for (const address of ['/', '/lagebuch/']) {
    const html = page(address)
    assert.match(html, /property="og:image" content="https:\/\/codeforfire\.github\.io\/preview\.png"/)
    assert.match(html, /property="og:image:alt" content="CodeForFire – Lagebuch, FwAssist und Freizeichen"/)
  }
  const png = readFileSync(dist('preview.png'))
  assert.equal(png.toString('latin1', 1, 4), 'PNG')
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1280, 640])
  assert.ok(png.length < 1_000_000)
})

test('code prints dark on white, also from the dark theme', () => {
  const styles = readFileSync(join(root, 'src/styles/custom.css'), 'utf8')
  const print = styles.slice(styles.indexOf('@media print'), styles.indexOf('\n}', styles.indexOf('@media print')))
  assert.match(print, /\.ec-line span\[style\^='--'\] \{\s*color: var\(--1, inherit\)/)
  assert.match(print, /\.frame pre \{\s*background: none/)
  assert.match(print, /\.frame pre > code \{\s*color: var\(--sl-color-text\)/)
  // These rules only win because Starlight keeps its own for code in a layer.
  const [sheet] = readdirSync(dist('_astro')).filter((f) => /^ec\..*\.css$/.test(f))
  assert.match(readFileSync(dist(join('_astro', sheet)), 'utf8'), /^\s*@layer starlight/)
  // The light theme's colour is the second one Starlight writes on each word.
  assert.match(page('/lagebuch/download/'), /style="--0:#[0-9A-F]{6};--1:#[0-9A-F]{6}"/)
})

test('the boxes for the previous and next page stay on this site', () => {
  const pages = readdirSync(dist('.'), { recursive: true }).filter((f) => f.endsWith('index.html'))
  const links = pages.flatMap((f) =>
    [...readFileSync(dist(f), 'utf8').matchAll(/<a\b[^>]*\brel="(?:prev|next)"[^>]*>/g)].map(
      ([tag]) => `${f}: ${tag.match(/href="([^"]*)"/)[1]}`,
    ),
  )
  assert.ok(links.length >= 8, `only ${links.length} links found`)
  assert.deepEqual(links.filter((link) => !/: \/[^/]/.test(link)), [])
})

test('the download page names the first start on macOS 15 and later', () => {
  const text = page('lagebuch/download').replace(/<[^>]+>/g, '').replace(/&#x26;|&amp;/g, '&')
  assert.match(text, /macOS 15/)
  assert.match(text, /Datenschutz & Sicherheit/)
  assert.match(text, /Dennoch öffnen/)
})
