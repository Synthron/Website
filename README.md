# Personal Project Website

A minimal, responsive, personal project website built with pure HTML, CSS and JavaScript. No frameworks, no runtime dependencies, no cookies. A small Node.js build script (`npm run build`) compiles the sources in `wwwroot/` into static pages in `dist/`. The site is multi-language (German as the default language, English in progress); see [Languages](#languages).

## Core Directives

1. **Pure stack**: the built site uses HTML5, CSS3 and vanilla JavaScript (ES2020+) only; no frameworks or libraries in the browser. Tooling is npm: packages may be installed and used for the build and tooling (declared in `package.json`). The output in `dist/` stays free of tracking, cookies and external services (see directives 5 and 8).
2. **Minimalistic design**: restrained colour palette, generous whitespace, no decorative noise, no animations beyond subtle transitions. The explicitly activated winter Easter egg is an exception.
3. **Responsive**: mobile-first layout; must work from 320px width up to large desktop screens.
4. **System fonts by default**: use the default font stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` and `ui-monospace, monospace` for code). Locally hosted font files are allowed only when the owner explicitly requests them for a specific use case; keep that exception scoped to the use case and include the font's required copyright and license notices. Do not load fonts from external services or CDNs.
5. **No cookies**: no cookies, no `localStorage`/`sessionStorage` for tracking, no third-party trackers, analytics or embeds that set cookies.
6. **Modular and expandable**: each page section, project entry and style concern lives in its own file/module. New projects are added by data, not by editing layout code.
7. **Accessible**: semantic HTML, keyboard navigable, sufficient contrast, `alt` text on images, `prefers-reduced-motion` respected.
8. **Lightweight**: no unnecessary assets; images optimised; no external requests required to render the site.

## Outline

```
Website/
├── README.md              # This file: directives, outline, todos
├── AGENTS.md              # Instructions for AI agents / contributors (AGENTS.md)
├── todo.md                # Open work only (content, deployment, release checks)
├── .gitignore             # Ignore OS/editor junk, node_modules/, dist/
├── .gitattributes         # LF line endings for text; binary for .bin/.jpg/.png/.webp
├── .editorconfig          # Indentation and encoding rules
├── .nvmrc                # Pins the local Node.js version to 24 (nvm)
├── .githooks/            # Versioned git hooks (pre-commit runs `npm run check` and `npm run lint`; activate with `npm run setup`)
├── .vscode/              # Shared editor config (tasks.json, launch.json, extensions.json)
├── package.json           # npm scripts and tooling dependencies
├── eslint.config.js       # ESLint flat config (npm run lint:js)
├── .stylelintrc.json      # Stylelint config (npm run lint:css)
├── .htmlvalidate.json     # html-validate config (npm run lint:html)
├── svgo.config.mjs        # SVGO config (npm run images, npm run vectorize)
├── playwright.config.mjs  # Playwright config (npm run test:e2e)
├── lighthouserc.json      # Lighthouse CI config (npm run lighthouse)
├── scripts/
│   ├── build.mjs          # Build CLI: wwwroot/ -> dist/ (orchestration only)
│   ├── build.test.mjs     # Integration test of `build.mjs --clean` on a temporary copy of wwwroot/
│   ├── lib/               # Build modules (importable, unit-testable)
│   │   ├── util.mjs       # Paths (`SITE_ROOT` env relocates wwwroot/ and dist/ for tests), error collection, escaping, small helpers; `walk()` rejects symlinks
│   │   ├── data.mjs       # Load and validate data/*.json (ajv + file checks)
│   │   ├── render.mjs     # HTML/XML renderers for directives and sitemap
│   │   ├── pipeline.mjs   # @raw, includes, tokens, directives, cache busting (assets/JS/CSS)
│   │   ├── checks.mjs     # Checks on the rendered output (links, anchors, language setup)
│   │   ├── scaffold.mjs   # Shared helpers of create/page/remove (languages, pages.json, folders.json)
│   │   ├── preview.mjs    # Shared helpers of serve/dev (root redirect, flasher detection)
│   │   ├── lighthouse.mjs # Overview page of the Lighthouse CI reports
│   │   ├── vectorize.mjs  # Raster -> SVG tracing (palette detection, colour layers, potrace, mismatch)
│   │   ├── highlight.mjs  # Build-time syntax highlighting of code blocks (data/code-languages.json)
│   │   └── *.test.mjs     # Unit tests (node --test): util, data, render, pipeline, checks, scaffold, preview, lighthouse, vectorize, highlight
│   ├── schemas/           # JSON Schemas for data/*.json (site, strings, nav, projects, ham, modules, pages, folders, code-languages)
│   ├── e2e/               # Playwright specs (*.spec.mjs)
│   │   ├── pages.spec.mjs # Every built page: 320/768/1280 px, console, requests, storage, focus; HTTP CSP header (inline styles on flasher pages only)
│   │   ├── language.spec.mjs # Language setup of the built site (lang, canonical, hreflang, selector, sitemap, RSS feeds, root redirect)
│   │   ├── modules.spec.mjs  # Module pages (header, back/previous/next links, language pairs, hidden modules)
│   │   ├── filter.spec.mjs   # Ham tag filter on the ham listing pages (hide/show entries, status count)
│   │   └── winter.spec.mjs   # Winter theme, accessibility and responsive behaviour
│   ├── create.mjs         # Scaffold a new project / ham page (or module page, --module) + data entry
│   ├── dev.mjs            # Dev server: build, serve, watch, live reload
│   ├── firmware.mjs       # Scaffold an assets/firmware/<suite>/manifest.json
│   ├── images.mjs         # WebP conversion, OG default image, SVG optimisation
│   ├── lighthouse.mjs     # Run Lighthouse CI and write the report overview (npm run lighthouse)
│   ├── page.mjs           # Scaffold a minimal secondary page in every language folder
│   ├── remove.mjs         # Delete a project / ham entry (or module page, --module) and its pages in all languages (npm run remove:project / remove:afu)
│   ├── report.mjs         # Report dist/ size, largest files, unused assets
│   ├── check-external.mjs # Manual HEAD checks of external links
│   ├── serve.mjs          # Local preview server for dist/
│   └── vectorize.mjs      # Trace flat-colour raster images (logos) to SVG (npm run vectorize)
├── dist/                  # Build output (generated, git-ignored, deploy this; includes sitemap.xml and <lang>/feed.xml)
└── wwwroot/               # Source (build input)
    ├── index.html         # Common bilingual landing page (fallback of the root redirect)
    ├── 404.html           # Common not-found page (English)
    ├── .htaccess          # Apache config for dm7wb.de (error page, headers, caching; production only)
    ├── favicon.svg        # Logo favicon (stroke-based vector; also the header brand icon)
    ├── robots.txt         # Crawler rules
    ├── partials/          # Build-time includes (not copied to dist/)
    │   ├── head.html      # Shared <head> content (charset, CSP, favicon, CSS, main.js)
    │   ├── header.html    # Shared skip link, header, language selector and nav (language pages)
    │   ├── header-common.html  # Skip link, brand and language selector only (common pages)
    │   └── footer.html    # Shared footer (copyright, footer nav, RSS icon)
    ├── templates/         # Source-only templates (not built, not deployed)
    │   ├── project-template.html  # Master project write-up template (all layouts)
    │   └── module-template.html   # Module page template (copied by create:project / create:afu --module)
    ├── de/                # German pages (default language)
    │   ├── index.html     # German home (intro, featured projects)
    │   ├── projekte.html  # Project listing page with tag filter (en: projects.html)
    │   ├── hamradio.html  # Ham radio page list with tag filter (see Ham Radio Pages)
    │   ├── about.html     # About and contact page
    │   ├── impressum.html # Legal: imprint
    │   ├── datenschutz.html # Legal: privacy policy (en: privacy.html)
    │   ├── rechtliches.html # Legal: legal notes (en: disclaimers.html)
    │   ├── afu/           # Ham radio pages (one per data/ham.json entry, named by `id`; collection folder "ham", mapped in data/folders.json)
    │   │   └── moxon-2m-70cm.html  # Moxon antenna page
    │   └── proj/          # Individual project pages (one per project, named by `id`; module pages in proj/<parent page>/, see Module Pages)
    │       ├── sy317.html # Static project page (from template)
    │       └── nixie-clock.html  # Static project page (from template)
    ├── en/                # English pages (remaining placeholders marked TODO, see todo.md)
    │   ├── index.html, projects.html, hamradio.html, about.html, impressum.html, privacy.html, disclaimers.html
    │   ├── ham/           # English ham radio pages
    │   └── proj/          # English project pages
    ├── css/
    │   ├── base.css       # Reset, custom properties, typography, colour schemes
    │   ├── layout.css     # Container, header, nav, footer, sections
    │   ├── components.css # Cards, tags, filter, buttons, messages
    │   ├── winter.css     # Optional falling circuit symbols
    │   ├── responsive.css # Breakpoints (640px, 960px), fluid type
    │   ├── terminal.css    # Hidden monochrome/CRT terminal Easter egg
    │   └── no-js.css      # Keeps the mobile navigation visible without JavaScript
    ├── js/
    │   ├── theme.js       # Early query-parameter theme bootstrap for Easter egg styles
    │   ├── main.js        # Bootstrap, initialises modules per page
    │   ├── projects.js    # Tag filter for the pre-rendered project list
    │   ├── nav.js         # Mobile navigation toggle
    │   ├── winter.js      # Optional decorative winter overlay
    │   └── vendor/        # Vendored third-party JS (no CDN)
    │       └── esp-web-tools/  # ESP Web Tools web flasher (self-contained)
    ├── data/              # Build input only (not copied to dist/)
    │   ├── nav.json        # Header navigation entries per language (label + href)
    │   ├── footer-nav.json # Footer navigation entries per language (label + href)
    │   ├── pages.json      # Pages with different file names per language (empty: pair by identical path)
    │   ├── folders.json    # Collection folder names per language (de: ham -> afu)
    │   ├── code-languages.json # Syntax highlighting rules per code language (keywords, comments, strings, numbers)
    │   ├── projects.json   # Project entries (single source of truth)
    │   ├── ham.json        # Ham radio page entries (list on hamradio.html)
    │   ├── modules.json    # Module pages below a project or ham entry (see Module Pages)
    │   ├── site.json       # Shared site info (languages, defaultLang, name, copyright, email, footerNote per language)
    │   └── strings.json    # UI strings per language (count labels, buttons, aria, status labels, feed description)
    └── assets/
      ├── fonts/         # Locally hosted fonts with per-font manifest and license files
        ├── img/           # Optimised images (WebP/SVG preferred)
        │   ├── og-default.png  # Default Open Graph image 1200×630 (generated by npm run images)
        │   ├── placeholder.svg  # Placeholder project image (wide)
        │   ├── placeholder-square.svg  # Placeholder (square)
        │   ├── placeholder-portrait.svg  # Placeholder (portrait)
        │   ├── plantomation_logo*.svg  # Plantomation logo, with and without text (traced from the PNGs)
        │   ├── SynPLC.svg  # SynPLC logo (traced from SynPLC.png)
        │   └── sy317_*    # sy317 project images (pic, render, schematic)
        ├── firmware/      # Web-flasher suites (one folder per firmware variant)
        │   ├── nixie-clock/  # bootloader.bin, partitions.bin, firmware.bin, manifest.json
        │   └── dummy/        # Example suite referenced by project-template.html (not built)
        └── icons/         # SVG icons
            ├── GitHub_Invertocat_White.svg  # Github mark (leading icon in the Source button)
            ├── flag-de.svg  # German flag (language selector)
            ├── flag-gb.svg  # UK flag (language selector)
            └── feed-icon.webp  # RSS icon 64×64 (feed link in the footer)
```

### Languages

The site is multi-language; open translation tasks are listed in [`todo.md`](todo.md).

- **Configuration** (`data/site.json`): `languages` (`code`, `name`, `locale`, `flag`), `defaultLang` (`de`, also the `x-default` and fallback language) and `footerNote` per language. The code is the folder name below `wwwroot/`.
- **Pages**: `wwwroot/<lang>/…` per language (`de/` is complete, `en/` holds placeholders). Two common pages live at the root: the landing page `index.html` (`lang="de"`, text blocks marked with their own `lang`) and `404.html` (English). Both use `partials/header-common.html` (brand and language selector, no nav). The legal pages exist in both languages (`de/datenschutz.html` ↔ `en/privacy.html`, `de/rechtliches.html` ↔ `en/disclaimers.html`, paired in `data/pages.json`).
- **Root redirect**: `.htaccess` (and the preview servers) redirect `/` to `/de/` or `/en/` by the first `Accept-Language` entry (`302`, `Vary: Accept-Language`); everything else gets the landing page.
- **Page pairs**: a page pairs with the page of the same path in another language (collection folders translated, see below). Pages with different file names per language are listed in `data/pages.json` (`[{ "de": "ueber-mich.html", "en": "about.html" }]`; project groups must contain `"de": "proj/{id}.html"`, ham groups `"de": "afu/{id}.html"`, module groups `"de": "proj/{parent id}/{module id}.html"` (only module pages; every path in the module folder of the parent in its language), and every path of a group must lie in the collection folder of its language). The language selector, the `hreflang` alternates and `npm run create:project`/`create:afu`/`page`/`remove` use these pairs; a missing counterpart leads to that language's home.
- **Collection folders** (`data/folders.json`, schema `scripts/schemas/folders.schema.json`): the folders of the collections can have a different name per language, `{ "ham": { "de": "afu" } }` (German ham pages in `de/afu/`, English ones in `en/ham/`). Keys are the internal folder names `proj` and `ham` (data files, ids, scripts and code keep using them); a language without a value (or a missing file) uses the key. Names are lowercase and hyphenated, unique per language and never the key of another collection; pages left in a key folder that is mapped away fail the build. Pages in collection folders pair by key and file name (`de/afu/x.html` ↔ `en/ham/x.html`) without a `pages.json` entry. The source tree carries the mapped names; the build does not rename output. In page text, link to a collection page with `{{langRoot}}{{folder:ham}}x.html`.
- **Localized data**: `strings.json`, `nav.json`, `footer-nav.json` hold one block per language; in `projects.json` `title`, `summary` and `tags` are objects per language (tag lists are independent, not translations, from a fixed vocabulary per language in the schema). `status` stays a German key; its label per language is `strings.<lang>.status`.
- **Missing translations**: the default language is required, other languages are optional. A project whose `title`/`summary` is missing or starts with `TODO` in a language (or whose page is missing) is hidden there (lists, filter, sitemap, alternates; its page is not built) and the build warns. Placeholders follow two conventions: `TODO` for project texts, `TODO_<German label>` for labels (navigation, strings, footer note).
- **Translations are written by the owner.** Agents only create structure and clearly marked placeholders unless asked to translate.

#### Add a language

1. `data/site.json`: add the language to `languages` (code, name, `locale` such as `fr_FR`, `flag` path; put the flag SVG into `assets/icons/`) and add `footerNote.<code>`.
2. `data/strings.json`, `data/nav.json`, `data/footer-nav.json`: add a block for the code (copy the default block; `TODO_<label>` until translated). Footer entries that point to pages that only exist in another language get `"lang": "<code>"`.
3. `data/projects.json` and `data/ham.json`: add the code to `title` and `summary` (`"TODO"`) and `tags` (`[]`) of every entry. Add the tag vocabulary for the code to `scripts/schemas/projects.schema.json` and `scripts/schemas/ham.schema.json` (`tags.properties.<code>`).
4. Create `wwwroot/<code>/` with `index.html`, `projects.html`, `about.html` and `proj/{id}.html` (copy the German pages and mark the texts `TODO`, or use the existing `en/` skeletons as a model). `npm run create:project`, `npm run create:afu` and `npm run page` create new pages in the new language automatically.
5. `wwwroot/.htaccess`: add a rewrite rule for the code next to the `de`/`en` rules; the preview servers read the codes from `site.json`.
6. `npm run build` (check the warnings), `npm test`, `npm run test:e2e`; add the new pages to `lighthouserc.json` if wanted.

### Build and Preview

Requires Node.js ≥ 24. Run `npm install` once after cloning and whenever `package.json` changes; it installs the tooling dependencies into `node_modules/` (git-ignored, never deployed).

| Command | Effect |
| --- | --- |
| `npm run build` | Deletes `dist/` and rebuilds it from `wwwroot/`. Exits non-zero on invalid data, unknown tokens/includes or broken internal links. |
| `npm run build:clean [-- --winter] [-- --terminal] [-- --no-img]` | Rebuilds `dist/` for deployment, excluding DRAFT/TODO pages and modules of excluded parents. `--winter` / `--terminal` includes that Easter egg's styles; `--no-img` omits images in `assets/img/` not referenced by a built page or its bundled CSS. Pass flags to npm after `--`, e.g. `npm run build:clean -- --winter --terminal --no-img`. |
| `npm run check` | Validation only: runs every build check (data, firmware manifests, tokens/includes/directives, links) and **writes nothing**. Fast pre-commit check; used by the git hook. |
| `npm run create:project -- "Name" "Brief" [flags]` | Scaffolds a new project: copies `templates/project-template.html` to `<lang>/proj/{id}.html` for every language and registers the project in `data/projects.json` (other languages as `TODO`). Flags: `--tags a,b`, `--featured`, `--status <value>`, `--repo <url>`, `--dry-run` (validate only). |
| `npm run create:afu -- "Name" "Brief" [flags]` | Same for a ham radio page: `de/afu/{id}.html`, `en/ham/{id}.html` (ham folder per language from `data/folders.json`; back link to the ham listing) and an entry in `data/ham.json`. Flags: `--tags a,b`, `--status <value>` (optional), `--repo <url>` (optional), `--dry-run`. |
| `npm run create:project -- --module <parent-id> "Name" "Brief"` | Scaffolds a module page below a project (`create:afu -- --module …` below a ham entry): copies `templates/module-template.html` into the module folder of the parent in every language and appends an entry to `data/modules.json`. Flags: `--status <value>` (default `in Arbeit`), `--dry-run`; see [Module Pages](#module-pages-datamodulesjson). |
| `npm run page -- "Title" [--title-<lang> "…"] [--nav\|--footer]` | Scaffolds a minimal secondary page (shared head with CSP/`{{name}}` title/description, header, `h1`, one prose section, footer) at `<lang>/{slug}.html` for every language; refuses to overwrite; pairs differently named pages in `data/pages.json`; optionally appends nav entries to `data/nav.json` / `data/footer-nav.json`. |
| `npm run remove:project -- <id>` | Deletes a project from `data/projects.json`, its pages in every language folder and its `pages.json` group; asks for confirmation (`--yes` skips the prompt). The image file is left in place. Refused while the project has modules. |
| `npm run remove:afu -- <id>` | Same for a ham radio page: entry in `data/ham.json`, `de/afu/{id}.html` / `en/ham/{id}.html` pages and `pages.json` group. |
| `npm run remove:project -- --module <parent-id> <module-id>` | Deletes a module (`remove:afu -- --module …` below a ham entry): its `data/modules.json` entry, its page in every language, its `pages.json` group and the module folder once it is empty; `--yes` skips the prompt. |
| `npm run report` | Prints a size report of `dist/` (run `npm run build` first): total size, largest files, page sizes (overall and per language), raster images not converted to WebP, unused images (the reserved `placeholder*.svg` are excluded). |
| `npm run check:external` | Sends a HEAD request to every external link found in `wwwroot/` (pages, partials, template, `data/*.json`) and reports the status. Manual only — never part of `build` or `check`. |
| `npm run firmware -- <suite> --chip <family> [--chip …]` | Creates `assets/firmware/<suite>/manifest.json` with a `builds` entry per `--chip` and prints the `<esp-web-install-button>` snippet. Supported chips: ESP32, ESP32-S2, ESP32-S3, ESP32-C3 (see Firmware section for offsets). |
| `npm run dev` | Build once, serve `dist/`, then rebuild automatically on changes in `wwwroot/` and `scripts/` (debounced `fs.watch`). Live reload via Server-Sent Events: the dev server injects a same-origin `<script src="/__reload.js">` into served HTML and broadcasts a reload after each successful build — never written into `dist/`, and the CSP (`'self'`) still holds. Build errors print to the terminal; the server keeps running so a fix triggers the next rebuild. Serves on `localhost:8000` (`PORT`/`HOST` overrides apply as with `serve`). |
| `npm test` | Runs the unit tests (`node --test "scripts/**/*.test.mjs"`): helpers, data loaders (fixture trees), renderers (nav, language selector, cards, sitemap, RSS feed, Open Graph), pipeline (page classification, tokens), output checks, the scaffolding helpers and the preview helpers; plus an integration test of `build:clean` (draft pages and their modules absent from files, links, sitemap and feeds). |
| `npm run lint` | Runs `lint:js`, `lint:css` and `lint:html` (stops at the first failing linter). Also run by the pre-commit hook. |
| `npm run lint:js` | ESLint over `wwwroot/js/` (browser) and `scripts/` + root configs (Node). |
| `npm run lint:css` | Stylelint over `wwwroot/css/`. |
| `npm run lint:html` | Builds, then runs html-validate over `dist/**/*.html`. |
| `npm run images [-- --dry-run]` | WebP next to raster originals in `assets/img/` (skipped when not smaller), creates `assets/img/og-default.png` if missing, optimises SVGs in place. Never overwrites existing outputs or originals. |
| `npm run vectorize -- <image> [<image> …] [--colors 0071bc,b32027] [--force] [--dry-run]` | Traces flat-colour raster images (logos, icons; `.png`/`.jpg`/`.webp`) to `<name>.svg` next to the original: detects the flat colours (or takes `--colors`; write them without `#` or quote them in PowerShell), traces one potrace layer per colour (larger layers extend under smaller ones, so no hairline gaps), optimises with `svgo.config.mjs`, then renders the SVG and prints the share of differing pixels. Warns above 5 % mismatch or when the SVG is larger than the original (photos, renders, gradients: keep the raster image). `<image>` is a path or a file name in `assets/img/`. Skips existing SVGs unless `--force`; `--dry-run` traces and reports without writing. The original stays. |
| `npm run test:e2e` | Builds, then runs the Playwright specs in `scripts/e2e/` against `scripts/serve.mjs` on port 8010: every page at 320/768/1280 px (`pages.spec.mjs`), the language setup of the built site (`language.spec.mjs`: `<html lang>`, canonical, `og:locale`, hreflang alternates, selector targets and `aria-current`, hidden projects, sitemap, RSS feeds, root redirect, keyboard use of the selector) and the module pages (`modules.spec.mjs`: header, back link and previous/next at the top and the bottom, language pairs, hidden modules; no tests while `data/modules.json` is empty) and the ham tag filter (`filter.spec.mjs`: each tag button shows exactly the tagged entries, "All" shows every entry, status count; an untagged entry is injected to prove hiding). |
| `npm run lighthouse` | Builds, then refreshes the `url` list in `lighthouserc.json` from the built pages in `dist/` (so every page is audited even after pages are added, renamed or removed) and runs Lighthouse CI (`scripts/lighthouse.mjs`) against `scripts/serve.mjs` on port 8020; reports go to `.lighthouseci/reports/` (never uploaded). Afterwards `.lighthouseci/reports/index.html` lists every page with its category scores (scores below a `categories:*` `minScore` assertion are framed) and links to its report; it is written even when assertions fail (the exit code stays the lhci status). |
| `npm run serve` | Serves `dist/` at `http://localhost:8000/` (`PORT` and `HOST` env vars override) with `Cache-Control: no-cache` (revalidates every request but, unlike `no-store`, keeps the back/forward cache usable) and the same security headers as production (mirrors `.htaccess`, flasher CSP exception detected from the served page); redirects directory requests to add the trailing slash and mirrors the root redirect (`/` → `/de/` or `/en/` by the first `Accept-Language` entry, `302` + `Vary: Accept-Language`; other languages get the landing page). `HOST=0.0.0.0` works for phone testing on the LAN, but WebSerial needs a secure context, so the web flasher will not work there. |
| `npm start` | Build, then serve. |
| `npm run clean` | Removes `dist/`. |
| `npm run setup` | Activates the versioned git hooks: sets `core.hooksPath` to `.githooks` (the `pre-commit` hook runs `npm run check`, then `npm run lint`). Run once after cloning. |

The build copies `wwwroot/` to `dist/` except `partials/`, `data/`, `templates/` and `assets/firmware/dummy/` (the template's example suite is not a real product, so it is not deployed). The regular build bundles all six stylesheets (`base.css`, `layout.css`, `components.css`, `winter.css`, `responsive.css`, `terminal.css`) in that order into `dist/css/site.css`; a clean build bundles only `base.css`, `layout.css`, `components.css` and `responsive.css` unless `--winter` and/or `--terminal` are passed after npm's `--`. `no-js.css` stays separate and is linked only inside `<noscript>`. HTML files and `robots.txt` are processed in this order: `@raw` blocks are set aside, then includes, tokens and directives run, regular stylesheet links are bundled, local asset URLs are cache-busted, the `@raw` blocks are put back unchanged and finally code blocks with `data-lang` are syntax-highlighted. The output is fully static: no `fetch()` and no runtime content loading. Deploy the contents of `dist/`.

Use `npm run build:clean` for deployment. It removes the previous `dist/` first, then omits entries marked as drafts in the project, ham radio or module data (a `DRAFT` title in any language), as well as pages whose HTML `<title>` or `<h1>` starts with `DRAFT` or `TODO` (leading whitespace is ignored; markers are case-sensitive). Modules of an omitted parent are also omitted. Existing rules for missing/TODO translations still apply. Generated lists, module navigation, language alternates, sitemap and feeds reference only included pages; manual links to omitted pages fail the normal link checks and must be removed before deployment. TODO markers elsewhere in a page remain warnings and do not exclude it. `npm run build:clean -- --winter` and `--terminal` include the respective Easter egg styles in the CSS bundle; without these flags those styles are omitted. `npm run build:clean -- --no-img` omits images under `assets/img/` that are not referenced by the rendered pages or bundled CSS. The regular `npm run build` remains unchanged and includes drafts and both Easter egg styles for local preview.

The build also generates `dist/sitemap.xml` from every built page (excluding `404.html`; `index.html` becomes the root URL). Project pages carry a `lastmod` from their `date`; all other pages (module pages included) take it from the last git commit date of their source file — today when the file has uncommitted changes, omitted when git is unavailable or the file is untracked. Draft projects, draft modules and all modules of a draft parent are not listed. Pages of projects that are hidden in a language are not built and therefore not listed; the sitemap has no `hreflang` alternates (those are `<link>` tags in the page heads). The build also fills the `Sitemap:` line in `dist/robots.txt`. Both use the canonical `url` in `data/site.json`. Keep `data/site.json`'s `url` current when the site moves domains.

### RSS Feeds

The build writes one RSS 2.0 feed per language to `dist/<lang>/feed.xml` (`https://dm7wb.de/de/feed.xml`, `/en/feed.xml`), so visitors can subscribe and get notified about new pages. Nothing to maintain by hand: publishing a page is enough.

- **Items**: every project, ham radio and module page visible in that language (same rules as the lists: drafts, modules of a draft parent and entries hidden in the language are left out). Title and summary come from the data files (module titles as `Parent — Module`), tags become `<category>` elements. `<link>` and `<guid>` are the absolute page URL, so an item stays the same item when its texts change; renaming or moving a page makes it a new item.
- **pubDate**: the author date of the commit that added the page source file (renames followed), so a page shows up as new when it is first committed; a page that is not committed yet gets today; without git the entry `date` (first of the month). Items are sorted newest first. Translations get their own date (when the page in that language was added).
- **Channel**: title `name` from `data/site.json`, link to the language home, description `strings.<lang>.feedDescription`, `<language>` and an `atom:link rel="self"`.
- **Discovery**: `partials/head.html` adds `<link rel="alternate" type="application/rss+xml">` with `{{feedHref}}` (feed readers and browser extensions find it on every page); the footer (`partials/footer.html`) shows the RSS icon (`assets/icons/feed-icon.webp`, alt text `strings.<lang>.feedLink`) after the footer nav, linking the feed of the page language. The link check treats the feeds as existing (they are written after the pages and not at all by `npm run check`).
- **Caching**: `.htaccess` revalidates `.xml` on every request (`no-cache`), so readers never get a stale feed.
- Feeds are written only when `url` in `data/site.json` is set (like the sitemap).

### Tooling Packages

Installed as `devDependencies`; none of them ship to `dist/`. Use these packages for the listed jobs instead of hand-written code for the same purpose.

| Package | Job | Command / config | Runs on |
| --- | --- | --- | --- |
| `eslint`, `@eslint/js`, `globals` | JS lint (`no-var`, `prefer-const`, `eqeqeq`; browser code: no storage APIs, `document.cookie`, `fetch` or `innerHTML`) | `npm run lint:js`, `eslint.config.js` | `wwwroot/js/` (browser globals), `scripts/` and root configs (Node globals); ignores `wwwroot/js/vendor/`, `dist/` |
| `stylelint`, `stylelint-config-standard`, `stylelint-declaration-strict-value` | CSS lint; BEM-light class names, `min-width` prefix media queries; colours only via custom properties outside `css/base.css` | `npm run lint:css`, `.stylelintrc.json` | `wwwroot/css/` |
| `html-validate` | HTML validation and accessibility rules (lowercase `<!doctype html>`) | `npm run lint:html`, `.htmlvalidate.json` | built pages in `dist/` (sources contain `{{tokens}}`) |
| `ajv` | JSON Schema validation of the data files | `scripts/schemas/*.schema.json`, used by `scripts/lib/data.mjs` | `wwwroot/data/*.json` |
| `sharp` | Raster → WebP, OG default image 1200×630 from `favicon.svg` | `npm run images`, `scripts/images.mjs` | `wwwroot/assets/img/`, `wwwroot/favicon.svg` |
| `svgo` | SVG optimisation | `npm run images`, `npm run vectorize`, `svgo.config.mjs` | `wwwroot/assets/img/`, `wwwroot/assets/icons/`, `wwwroot/favicon.svg` |
| `potrace` | Raster → SVG tracing of flat-colour logos (with `sharp` for the colour masks) | `npm run vectorize`, `scripts/vectorize.mjs`, `scripts/lib/vectorize.mjs` | images given on the command line (default folder `wwwroot/assets/img/`) |
| `@playwright/test` | Browser checks: 320/768/1280 px (no horizontal overflow), console errors, external requests, cookies/storage, visible keyboard focus | `npm run test:e2e`, `playwright.config.mjs`, `scripts/e2e/*.spec.mjs` | `dist/` via `scripts/serve.mjs` (port 8010) |
| `@lhci/cli` | Lighthouse scores (accessibility and performance ≥ 90) | `npm run lighthouse`, `lighthouserc.json`, `scripts/lighthouse.mjs` | `dist/` via `scripts/serve.mjs` (port 8020) |

- Playwright needs a browser once: `npx playwright install chromium`. Alternatively use an installed browser: `$env:PLAYWRIGHT_CHANNEL='msedge'` (or `chrome`) before `npm run test:e2e`. Lighthouse CI uses the installed Chrome (`CHROME_PATH` overrides).
- Lighthouse CI uploads reports to a public server by default (`temporary-public-storage`); `lighthouserc.json` sets `upload.target` to `"filesystem"` — keep it that way.
- Name Playwright files `*.spec.mjs`: `npm test` runs every `*.test.mjs` under `scripts/`.
- Generated reports (`test-results/`, `playwright-report/`, `.lighthouseci/`) are git-ignored.
- `npm run build` and `npm run check` stay fast and offline: only `ajv` runs inside them. Lint runs via `npm run lint` (and the pre-commit hook); Playwright and Lighthouse run on demand.
- `html-validate` and the build's `checkHtmlRules` overlap on purpose: the build check (one `h1`, `<html lang>`, `alt`, no inline scripts or `style` attributes) runs offline in every build and `npm run check`; `html-validate` adds full HTML5 content-model, ARIA and landmark rules on the built pages.
- `data/site.json`, `data/strings.json` and `data/code-languages.json` reference their schema via `$schema`; the array files (`projects.json`, `ham.json`, `modules.json`, `pages.json`) and the nav files (`nav.json`, `footer-nav.json`) are mapped via `json.schemas` in `.vscode/settings.json`.
- Add a package with `npm i -D <name>` and list it in this table in the same change. In PowerShell, quote scoped names: `npm i -D '@scope/name'` (a bare `@` starts splatting).

### Open Graph and Canonical Tags

Every built page except `404.html` automatically gets a canonical link and Open Graph tags injected into its `<head>` by the build:

- `canonical`, `og:url`, `og:type="website"`, `og:locale`, `og:site_name`, `og:title` and `og:description` come from `data/site.json` plus the page's own `<title>` and `meta name="description"` (parsed from the rendered page, so they always match). `og:locale` is the `locale` of the page language (`de_DE`, `en_GB`).
- Pages that exist in two or more languages also get `<link rel="alternate" hreflang="…">` for every available version (a project hidden in a language gets none), `hreflang="x-default"` pointing to the root `/`, and `og:locale:alternate` for the other versions.
- `og:image` uses the project's raster image (`.png`/`.jpg`/`.webp`) on project pages; module pages use the module's raster image, else the parent's; every other page (and SVG images) uses `assets/img/og-default.png`. Create that file once — 1200×630, logo on a plain background: `npm run images` generates it from `favicon.svg` (or make it by hand in GIMP); until it exists the build warns and the image tag is omitted. The image URL is cache-busted like any local asset.
- No page edits needed: the tags are added at build time. Keep `url` in `data/site.json` current (it is the canonical base).

### Deployment

The site is hosted on an Apache webserver at `dm7wb.de` (Cloudflare is DNS only) and deployed by uploading the **contents** of `dist/` via SFTP to the web root. There is no CI and no scripted upload — this is a manual step.

1. Run `npm run build:clean` to generate deployment output without DRAFT/TODO pages. The output is fully static and self-contained in `dist/`. Other build commands (including lint and end-to-end tests) rebuild with drafts, so run `build:clean` last before uploading.
2. Upload the **contents** of `dist/` (not the `dist/` folder itself) to the web root of `dm7wb.de`, overwriting existing files.
3. SFTP clients often hide dotfiles — make sure `.htaccess` is uploaded too (it carries the caching and security headers, see [Supporting Files](#supporting-files)).
4. Delete files on the server that no longer exist in `dist/` (e.g. removed pages or renamed assets), so stale content is not served. **First upload of the language layout:** delete the old `/html/` folder; its pages moved to `/de/` and there are no redirects from the old URLs (the site was still under construction).
5. No Cloudflare cache purge is needed (DNS only, no proxy).

The `.htaccess` rules apply only on Apache; `npm run serve` ignores them, so always verify the production headers and the HTTPS redirect after a deploy. Verify the language setup too:

- Root redirect: `curl -sI -H "Accept-Language: de" https://dm7wb.de/` → `302` to `/de/`; `en-GB` → `/en/`; `fr` or no header → `200` (landing page). All of them carry `Vary: Accept-Language`.
- `https://dm7wb.de/de/` and `/en/` serve their `index.html`; a missing page deep in a language folder (`/en/does-not-exist`) shows the English `404.html`.
- The flasher page has the `style-src 'self' 'unsafe-inline'` header in every language (`curl -sI https://dm7wb.de/de/proj/nixie-clock.html`).
- `https://dm7wb.de/html/` is gone (404).

### Easter Egg Styles

A page can opt into the optional terminal style by opening it with the exact query parameter `?css=terminal`. The parameter is evaluated per HTTP document request: a missing, empty or unknown `css` value keeps the default style. When terminal mode is active, internal HTML-page links receive `css=terminal` while external links, hash links and local asset/file links remain unchanged. The theme is not persisted separately; reloading or opening an internal page outside a link returns to the default style unless the parameter is present. Terminal text uses the locally hosted VT323 font, with its license under `assets/fonts/VT323/`.

The optional winter style is activated with `?css=winter` and follows the same link and persistence rules. A fixed, non-interactive overlay draws small grey circuit symbols in front of the page, with fewer symbols on narrow screens and colours adapted to light and dark mode. It is hidden from assistive technology, disabled when reduced motion is requested and paused in background tabs. With JavaScript disabled, the page remains unchanged. This optional animation is an exception to the minimalistic design directive.

### Caching and Cache Busting

The build appends a `?v=<hash>` query string to URLs of local cacheable assets (`.css`, `.js`, `.ttf`, images, `favicon.svg`): the regular stylesheets become `<link rel="stylesheet" href="css/site.css?v=c6e1b42a">`, while `no-js.css` remains a separate stylesheet. `<hash>` is the first 8 hex characters of the SHA-256 of the file's **content** (computed with `node:crypto`), so it changes automatically whenever the file changes — no counters or stored state, and the build stays deterministic. This makes it safe to serve versioned assets with a long `Cache-Control` in `wwwroot/.htaccess`, while HTML, firmware manifests and `.bin` files stay unversioned and are revalidated there too.

- Our own ES modules (`js/main.js` → `./nav.js?v=…`) and CSS `url(…)` references are versioned too, on output only. `js/vendor/` internals are left untouched (their chunk file names already carry hashes); only `install-button.js` gets `?v=` from the HTML.
- The link check strips the `?v=` suffix before resolving, so broken links still fail the build.
- A build pass is deterministic: running twice yields identical hashes, and touching one file only changes the hashes of that file and of the files that reference it.
- Never hard-code a `?v=` suffix in `wwwroot/` sources; it is added at build time only.

### Language Checks

Beyond the link, anchor and HTML-rule checks, the build verifies the language setup (`scripts/lib/checks.mjs`):

| Check | Result |
| --- | --- |
| `<html lang>` of a language page differs from its language | fail |
| Page of a non-default language without a default-language counterpart | fail |
| Default-language page without a counterpart in another language (project pages are covered by the project data warnings) | warn |
| Project page without project data in its language | warn |
| Page nested deeper than `<folder>/<parent page>/<module>.html` in a collection folder; module folder without its overview page next to it (a renamed overview page names the folder to rename) | fail |
| Module page without a `data/modules.json` entry or of an unknown parent | fail |
| Visible, non-draft module page that its overview page in the same language does not link | warn |
| Link from a language page into another language's folder (the language selector and entries with `hreflang`/`lang` are exempt; common pages are not checked) | warn |
| Link into the removed `html/` folder (old URLs; the pages moved to `<lang>/`) | fail |
| Flasher page (`<esp-web-install-button>`) whose file name is not covered by a `<Files>`/`<FilesMatch>` block with `'unsafe-inline'` in `wwwroot/.htaccess` (also when `.htaccess` is missing) | fail |
| Symbolic link anywhere below `wwwroot/` (it could copy files from outside the tree into `dist/`) | fail |

`TODO` placeholders and missing translations in `data/projects.json` are reported when the data is loaded (one warning per project and language). Built pages that still contain "Placeholder paragraph" or `TODO` / `TODO_…` / `TODO:` markers outside HTML comments get one warning each (with the number of markers).

### Build-time Templating

Content is never hard-coded where it can be generated. Source pages use these constructs:

| Construct | Result |
| --- | --- |
| `<!-- @include head -->` / `<!-- @include header -->` / `<!-- @include header-common -->` / `<!-- @include footer -->` | Inserts `partials/head.html` / `partials/header.html` (language pages) / `partials/header-common.html` (landing page and 404: brand and language selector only) / `partials/footer.html` (any file in `partials/` works by its name). |
| `{{csp}}` | Content Security Policy for the page. Pages containing `<esp-web-install-button>` automatically get `style-src 'self' 'unsafe-inline'` added. Used in `partials/head.html`. |
| `{{lang}}` | Language of the current page: the language folder; on the common root pages the literal `<html lang="…">` of the source (landing page `de`, `404.html` `en`). Other root files such as `robots.txt` use the default language. |
| `{{langRoot}}` | Relative path from the page to its language folder (`""` for pages directly in it, `"../"` one level deeper); equals `{{root}}` on the common root pages. |
| `{{t:key}}` | UI string `key` of the page language from `data/strings.json` (HTML-escaped; unknown or non-text keys fail the build). |
| `{{folder:<key>}}` | Folder name of the collection folder `<key>` (`proj`, `ham`) in the page language from `data/folders.json`, with trailing slash (`{{folder:ham}}` → `afu/` in German, `ham/` in English). Unknown keys fail the build. Use it for hand-written links to project or ham pages: `{{langRoot}}{{folder:ham}}moxon-2m-70cm.html`. |
| `{{name}}`, `{{year}}`, `{{email}}` | Values from `data/site.json`. |
| `{{footerNote}}` | `footerNote` of the page language from `data/site.json`. |
| `{{url}}`, `{{sitemapUrl}}` | Canonical base URL and `https://…/sitemap.xml` from `data/site.json` (`url`). Used by `robots.txt`. |
| `{{feedHref}}` | Relative path to the RSS feed of the page language (`{{root}}<lang>/feed.xml`; root-relative on `404.html`). Used by the feed autodiscovery link in `partials/head.html` and the RSS icon in `partials/footer.html`. |
| `{{root}}` | Relative path to the web root (`""` for root pages, `"../"` for pages directly in a language folder). |
| `<!-- @nav -->` | Nav list built from `data/nav.json` for the page language; sets `aria-current="page"` on the entry whose `href` is the current page. Renders nothing on common pages (brand only). Used in `partials/header.html`. |
| `<!-- @footer-nav -->` | Footer nav list built from `data/footer-nav.json` for the page language; same `aria-current="page"` handling as `@nav`. Entries with `lang` pointing to another language get `lang`/`hreflang`. Used in `partials/footer.html`. |
| `<!-- @lang-switch -->` | Language selector: one link per language (flag, code, language name as `aria-label`) to the same page in that language, else to that language's home; `aria-current="true"` on the current language of a language page. Renders nothing with a single configured language. Cards, status labels and the link hint word use the page language. |
| `{{projectTitle}}`, `{{projectSummary}}` | Title/summary (in the page language) of the project whose page this is: `<lang>/proj/{id}.html` or the mapped name from `data/pages.json`. On ham pages (`<lang>/<ham folder>/{id}.html`, `de/afu/`, `en/ham/`) the same tokens hold the ham entry's title/summary; on module pages those of the parent. |
| `{{moduleTitle}}`, `{{moduleSummary}}` | Title/summary (in the page language) of the module on a module page (`data/modules.json`). Module pages use `<title>{{projectTitle}} — {{moduleTitle}} — {{name}}</title>` and `{{moduleSummary}}` as `meta description`. Unknown elsewhere (the build fails). |
| `{{parentPage}}` | On module pages: path of the overview page relative to the language folder (mapped name per language, e.g. `proj/synsps.html` / `proj/synplc.html`); use it as `{{langRoot}}{{parentPage}}`. |
| `{{projectsPage}}`, `{{hamPage}}` | File name (in the page language) of the projects listing (`projekte.html` ↔ `projects.html`) / ham radio listing (`amateurfunk.html` ↔ `hamradio.html`) page, resolved from `data/pages.json` (the group is keyed by the default-language name). Used by the back link on project and ham pages, so the target is never hard-coded per language. |
| `<!-- @project-header -->` | Project page header (h1, summary, status/date, tags, links) from `data/projects.json`; on ham pages from `data/ham.json` (status and links only when set). |
| `<!-- @module-header -->` | Module page header: parent title as `h1` (not linked), module title as `h2` (`page-header__module`), module summary, status and date. Fails outside module pages. |
| `<!-- @module-nav -->` | Module navigation (`p.module-nav`, used at the top and the bottom of a module page): back link to the overview page (`←` + parent title), previous/next module of the same parent in `data/modules.json` order with the generic labels `strings.prev` / `strings.next` (`rel="prev"`/`"next"`); only modules shown in the page language, drafts skipped, no link at the ends. Fails outside module pages. |
| `<!-- @projects all\|featured level=2\|3 id=list-id -->` | Pre-rendered project card grid, newest first; drafts are skipped. |
| `<!-- @toc -->` | Linked table of contents (`nav.toc`, heading `strings.toc`, ordered list) of every `<h2>` that follows the directive in the page source; headings rendered by directives (`@module-header`) and `@raw` blocks are not listed. Every listed `<h2>` needs an `id`; a heading without one, or no heading at all, fails the build. Place it after `@project-header` / `@module-header` on longer pages. |
| `<!-- @ham-list level=2\|3 id=list-id -->` | Pre-rendered list of the ham pages from `data/ham.json` (title link, date, status if set, summary, tags), newest first; drafts are skipped; `strings.noHamPages` when empty. |
| `<!-- @tag-filter list-id [from=projects\|ham] -->` | Tag filter buttons and status line for the list with that `id`. `from` selects the data (default `projects`); `from=ham` uses the ham tags and the count words `hamCountSingular`/`hamCountPlural`. Hidden until `js/projects.js` runs. |
| `<!-- @raw -->` … `<!-- @endraw -->` | Everything in between is output verbatim: no includes, tokens or directives. Use it for code samples that show `{{…}}` or `<!-- @… -->`. The markers are removed; HTML-escape the content yourself (e.g. `&lt;` inside `<pre><code>`). Unmatched markers fail the build. |
| `<pre class="code-block" data-lang="…"><code>…</code></pre>` | Syntax highlighting at build time (`scripts/lib/highlight.mjs`): keywords, comments, numbers and strings are wrapped in `span.code-block__keyword` / `__comment` / `__number` / `__string` (colours `--color-code-*` in `css/base.css`). `data-lang` is a key of `data/code-languages.json`; an unknown key, markup inside the code or an unsupported named entity (only `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;`, `&nbsp;` and numeric ones) fails the build. Runs after the `@raw` blocks are restored, so it applies inside `@raw` too. Blocks without `data-lang` stay plain. |

All inserted values are HTML-escaped. Use `{{name}}` (not a hard-coded name) in every `<title>` and `meta[name="description"]`. Source files in `wwwroot/` are templates and are not meant to be opened directly in a browser; open the built files in `dist/`.

The build validates every data file (schemas in `scripts/schemas/`, cross-checks in `scripts/lib/data.mjs`: language keys, status labels, unique ids, image and page files per language, `pages.json` groups) and checks every internal link in the output: `href`, `src`, `manifest` (firmware flasher), `poster` and all candidates of `srcset`. Same-page and cross-page anchors (`#id`) and the ids referenced by `aria-labelledby` / `aria-describedby` must exist; duplicate ids fail.

### Shared Head, Header and Footer

The common `<head>` content (charset, viewport, CSP, colour scheme, favicon, stylesheets, `js/main.js`) lives in `wwwroot/partials/head.html`. Every page keeps only its page-specific head entries:

```html
<head>
  <!-- @include head -->
  <meta name="description" content="… {{name}} …">
  <title>… — {{name}}</title>
</head>
```

The header (skip link, brand, language selector, nav) and footer live once in `wwwroot/partials/`; the landing page and `404.html` use the smaller `header-common.html` (skip link, brand, selector). Edit them there; every page picks them up on the next build. All texts come from `data/strings.json` via `{{t:key}}`. On mobile, the nav starts collapsed and the toggle visible to avoid a layout shift during JavaScript initialisation. A `<noscript>` stylesheet keeps the nav expanded and hides the inactive toggle when JavaScript is disabled. The language selector sits next to the toggle, outside the collapsible nav. Required header structure (used by `css/layout.css` and `js/nav.js`):

```html
<header class="site-header">
  <div class="container site-header__inner">
    <a class="site-brand" href="{{langRoot}}index.html">…</a>
    <!-- @lang-switch -->
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">{{t:menu}}</button>
    <nav class="site-nav is-collapsed" id="site-nav" aria-label="{{t:mainNavLabel}}">…</nav>
  </div>
</header>
```

The footer mirrors the header: a `site-footer__nav` element (fed by `@footer-nav`) next to the copyright info:

```html
<footer class="site-footer">
  <div class="container site-footer__inner">
    <nav class="site-footer__nav" aria-label="{{t:footerNavLabel}}">…</nav>
    <div class="site-footer__info">…</div>
  </div>
</footer>
```

### Navigation (`data/nav.json`)

The navbar is generated from `data/nav.json`, an object with one ordered array per language; the footer nav comes from `data/footer-nav.json` (same shape) via `<!-- @footer-nav -->` (see `partials/footer.html`). Add, remove or reorder entries in either file to control which pages appear.

```json
{
  "de": [
    { "label": "Start", "href": "index.html" },
    { "label": "Projekte", "href": "projects.html" }
  ],
  "en": [
    { "label": "Home", "href": "index.html" },
    { "label": "Projects", "href": "projects.html" },
    { "label": "Imprint (German)", "href": "impressum.html", "lang": "de" }
  ]
}
```

`href` is relative to the language folder (the build prefixes `<lang>/` and `../` where needed) or an absolute `http(s)` URL (rendered with `rel="noopener noreferrer"`). An optional `lang` points to a page in another language (e.g. English footer → German legal pages) and adds `lang`/`hreflang` to the link. Internal targets must exist or the build fails on the broken link. Both files use the same schema; every configured language needs an array.

### Site Config (`data/site.json`)

Shared site info lives in `data/site.json` — the single source of truth, applied at build time.

| Field | Used for |
| --- | --- |
| `languages` | Configured languages: `code` (folder name), `name` (in that language, selector label), `locale` (Open Graph, e.g. `en_GB`), `flag` (SVG path inside `wwwroot/`). |
| `defaultLang` | Fallback and `x-default` language; must be a configured code. |
| `name` | Header brand, `{{name}}` in titles/descriptions/intro, footer copyright. |
| `url` | Canonical base URL (sitemap, canonical and Open Graph URLs). |
| `copyrightYear` | Footer copyright line (optional; defaults to the build year). |
| `footerNote` | Footer note, one text per configured language. |
| `email` | Contact `mailto:` link on the About page. |

### Script Hooks

`js/main.js` initialises modules based on data attributes in the page (emitted by the build):

| Attribute | Effect |
| --- | --- |
| `data-tag-filter="<list-id>"` | Filter host for the list with that `id`; `js/projects.js` reveals it and toggles the cards (or ham list items) via their `data-tags`. |
| `data-filter-status="<list-id>"` | Live status text with the result count. |
| `data-count-singular` / `data-count-plural` / `data-with-tag` / `data-quote-open` / `data-quote-close` / `data-lang` | Count words, the "mit Tag" connector and the quote marks of the page language, rendered from `data/strings.json` so `js/projects.js` never hard-codes labels. |

### Project Write-up Template

[`wwwroot/templates/project-template.html`](wwwroot/templates/project-template.html) is the master template for writing about a project. It is a reference page that is not built into `dist/`; it demonstrates every supported layout pattern with placeholder body content. Its header, title and description are generated from `data/projects.json` like any project page.

- To write a new project page, run `npm run create:project` (it adds the project to `data/projects.json` and copies the template to `<lang>/proj/{id}.html` for every language; `npm run create:afu` does the same for ham pages), keep the includes and `@project-header`, and replace the placeholder body content.
- Each numbered section shows one layout pattern: pure text, text with a small image, full-width image, text/image side by side, image gallery, callout, code block (one example per highlighted language: `c`, `ca65`, `bash`, `js`), lists, and table.
- `<!-- @toc -->` after `@project-header` renders a linked table of contents of the sections (each `h2` needs an `id`, as in the template). Keep it on longer pages and delete it on short ones; it works on module pages too (after `@module-header`).
- The styles for all patterns live in `css/components.css` (base) and `css/responsive.css` (breakpoints at 640px and 960px). Do not add inline styles.
- To add a NEW layout pattern, append a new numbered section to the template, add its styles to `css/components.css` (and `css/responsive.css` if it needs breakpoints), and note it here.
- Placeholder images for different aspect ratios live in `assets/img/` (`placeholder.svg` wide, `placeholder-square.svg`, `placeholder-portrait.svg`). They are reserved (template references, scaffold default image), so the build and `npm run report` never list them as unused.
- Project cards link to a static page per project at `<lang>/proj/{id}.html` (e.g. `de/proj/sy317.html`; other languages may use a mapped name from `data/pages.json`). Title and preview image both link there; the image link is hidden from keyboard and screen readers (`tabindex="-1"`, `aria-hidden`) so each card has one link stop. The template is never built; `npm run create:project` / `create:afu` copy it.
- Module pages use the smaller [`wwwroot/templates/module-template.html`](wwwroot/templates/module-template.html) (not built either): head with `{{moduleSummary}}` and the title `{{projectTitle}} — {{moduleTitle}} — {{name}}`, `@module-nav` at the top, `@module-header`, one placeholder section, `@module-nav` at the bottom. Every layout of the project template works on module pages too. `--module` of `create:project` / `create:afu` copies it.

### Scaffolding a New Project or Ham Page (`npm run create:project`, `npm run create:afu`)

`npm run create:project` scaffolds a new project, `npm run create:afu` a new ham radio page, both from the master template so you do not have to copy files and hand-edit JSON. Both take two arguments: the **name** and a one-sentence **brief** (used as the `summary`).

```sh
npm run create:project -- "My Project" "One-sentence description of the project."
npm run create:afu -- "T2LT Antenne" "One-sentence description." --tags antenne
```

The command:

- Derives a lowercase, hyphenated `id` from the name (e.g. `My Project` → `my-project`) and refuses to run if that `id` already exists in the data file, in the other collection's data file (ids are unique across `projects.json` and `ham.json`) or as a page in any `<lang>/proj/` (ham folder of the language, e.g. `de/afu/`, `en/ham/`) folder (mapped names from `data/pages.json` and `data/folders.json` included). Unknown flags fail.
- Copies `templates/project-template.html` to `<lang>/proj/{id}.html` (`de/afu/{id}.html`, `en/ham/{id}.html`) for **every** configured language (without the master-template instruction comment; ham pages get the ham back link). The back link target is resolved per language at build time (`{{projectsPage}}` / `{{hamPage}}`, see Build-time Templating), so scaffolded pages always point at the right listing page (`projekte.html` in German, `projects.html` in English).
- `create:project` appends an entry to `data/projects.json` with the required schema: `id`, `title` and `summary` per language (the default language gets the name/brief, every other language `"TODO"`), `tags` per language (the default language gets `--tags`, others start empty), `status` (`--status`, default `"in Arbeit"`), `date` (current `YYYY-MM`), `links` (`repo` from `--repo`, else `null`; `demo` `null`), the placeholder image, and `featured` (`--featured`). The project stays hidden in a language until its `TODO` texts are replaced.
- `create:afu` appends the slim entry to `data/ham.json`: `id`, `title`, `summary`, `tags`, `date`; `status` and `links` only when `--status` / `--repo` are given. `--featured` is rejected.
- `--dry-run` validates and prints the entry without writing anything.

After scaffolding, replace the placeholder body on the new pages and set `tags` (projects also `links` and `image`) in the data file, then run `npm run build`. For module pages (`--module <parent-id>`) see [Module Pages](#module-pages-datamodulesjson).

### Scaffolding a Secondary Page (`npm run page`)

`npm run page -- "Title"` creates a minimal page for secondary content so you do not have to copy an existing page by hand.

```sh
npm run page -- "Petikette" --nav
```

The command:

- Derives a lowercase, hyphenated `slug` from the title (`ü`/`ä`/`ö`/`ß` are transliterated, e.g. `Über mich` → `ueber-mich`) and refuses to overwrite an existing `<lang>/{slug}.html` or to use the name of a collection folder of that language (`proj`, `afu` in German, `ham` in English).
- Creates the page in **every** language folder. Other languages get `TODO_<title>` titles and a `TODO` text unless `--title-<lang> "…"` is given; then that language's file name follows its title and the differing names are paired in `data/pages.json`.
- Writes a minimal template: shared `<!-- @include head -->` (CSP, title and `meta description` with `{{name}}`, stylesheets, `main.js`), `<!-- @include header -->`, an `h1`, one `prose` section, `<!-- @include footer -->`.
- With `--nav` / `--footer` it appends `{ "label": "<Title>", "href": "{slug}.html" }` to the matching language array of `data/nav.json` / `data/footer-nav.json` (skips duplicates). `--description "…"` overrides the placeholder `meta description` of the default language.

After scaffolding, replace the placeholder body text and add the page to the README outline, then run `npm run build`.

### Removing a Project or Ham Page (`npm run remove:project` / `remove:afu`)

`npm run remove:project -- <id>` removes a project you no longer want to publish; `npm run remove:afu -- <id>` does the same for a ham radio page (`data/ham.json`, `de/afu/`, `en/ham/`):

- Validates `<id>` (lowercase, hyphenated) and looks it up in `data/projects.json` (or `data/ham.json`); if the id belongs to the other collection, the error names the right script.
- Asks for a confirmation prompt (listing the files) and deletes the entry plus its page in every language folder (`<lang>/proj/{id}.html` / `de/afu/{id}.html`, `en/ham/{id}.html` or the mapped name) and its group in `data/pages.json`; pass `--yes` to skip the prompt.
- Refuses an entry that still has modules in `data/modules.json` and prints the commands to remove them first: `npm run remove:project -- --module <parent-id> <module-id>` (`remove:afu` for ham entries) deletes the module entry, its page in every language, its `pages.json` group and the module folder once it is empty.
- The project's image file is left in place — images can be shared between projects. Delete it manually if nothing references it anymore (`npm run report` lists unused images).
- Run `npm run build` afterwards and remove the now-stale files from the server on the next deploy.

### Firmware / Web Flasher

Some projects ship firmware that visitors can flash to an ESP32 directly from the browser over USB-serial. This uses [ESP Web Tools](https://esphome.github.io/esp-web-tools/) (vendored locally — no CDN, no external requests).

- The library lives in `js/vendor/esp-web-tools/` (all modules of the `dist/web/` build, kept as-is so relative imports resolve). Reference it with `<script type="module" src="{{root}}js/vendor/esp-web-tools/install-button.js"></script>`.
- Firmware suites live in `assets/firmware/<suite>/` (copied to `dist/` like any other asset). Each suite is a folder holding its own `manifest.json` and the binaries it references, e.g. `assets/firmware/nixie-clock/{bootloader.bin, partitions.bin, firmware.bin, manifest.json}`. Different projects or variants live in separate folders, so each can use the same file names without collisions.
- Each `manifest.json` references the binaries in its own folder (paths are relative to the manifest). For a plain app image (typical Arduino/PlatformIO build) flash **all three** parts per chip with the correct offsets: partitions at `0x8000` and the app at `0x10000` for every family; the bootloader offset depends on the chip — `0x1000` for ESP32 and ESP32-S2, `0x0` for ESP32-S3 and ESP32-C3. Flashing a plain app at offset `0` overwrites the bootloader and partition table ("invalid header" boot-loop). If you instead use a combined/factory image, offset `0` is correct. The binaries are committed in git per suite in `assets/firmware/<suite>/`; they are not provided separately, so a checkout always contains everything the build and deployment need. The build validates every manifest: it must parse as JSON, `builds[].parts[].path` must be a relative path inside the suite folder (no `../`, absolute paths, URLs or backslashes) that points to a real file, every `offset` must be an integer, and offsets of known files (`bootloader.bin`/`partitions.bin`/`firmware.bin`) are checked against the `chipFamily` (a mismatch warns).
- Scaffold a suite with `npm run firmware -- <suite> --chip ESP32` (repeat `--chip ESP32-S3` etc. for several builds in one manifest). Each build expects its binaries under `<chip>/` (e.g. `esp32s3/bootloader.bin`). The command prints the button snippet for the project page.
- To flash, add one `<esp-web-install-button manifest="{{root}}assets/firmware/<suite>/manifest.json"></esp-web-install-button>` per firmware variant — you can add several buttons on one page, each targeting a different manifest. See section 10 ("Firmware / web flasher") in `project-template.html` for a working example with two buttons. Include the vendored script before `</body>`.
- The page CSP must allow the component's injected styles (`style-src 'self' 'unsafe-inline'`). The build adds this automatically via `{{csp}}` on every page that contains `<esp-web-install-button>`; other pages keep the strict policy. The flasher needs a secure context (HTTPS or `localhost`) for the WebSerial API — serving over a LAN IP like `http://192.168.x.x` will not expose WebSerial.
- On **Linux**, Chrome/Chromium hides the Web Serial API by default; launch with `google-chrome --enable-features=WebSerialPorts` (fully quit Chrome first, or the flag is ignored). On macOS/Windows WebSerial works out of the box in current Chrome/Edge.

### Placeholders

Name, copyright and email come from `data/site.json`. Content still to replace (`TODO` / `TODO_…` markers, "Placeholder paragraph" text) is listed in [`todo.md`](todo.md); the build warns about every leftover placeholder.

### Supporting Files

| File | Purpose |
| --- | --- |
| `.editorconfig` | UTF-8, LF line endings, 2-space indent for HTML/CSS/JS/JSON, trim trailing whitespace. |
| `.gitignore` | Ignore `.DS_Store`, `Thumbs.db`, editor folders (`.vscode/`, `.idea/`), `node_modules/`, `dist/`, test and Lighthouse reports. `.vscode/` is ignored except the shared `tasks.json`, `extensions.json` and `launch.json`. |
| `package.json` | npm scripts and tooling dependencies (preferably `devDependencies`); none of them ship to `dist/`. |
| `wwwroot/robots.txt` | Crawler rules; the `Sitemap:` line is filled from `data/site.json` at build time. |
| `dist/sitemap.xml` | Generated by the build from all built pages (excludes `404.html`); not a source file. |
| `dist/<lang>/feed.xml` | RSS 2.0 feed per language, generated by the build (see [RSS Feeds](#rss-feeds)); not a source file. |
| `wwwroot/favicon.svg` | Logo favicon (stroke-based SVG redraw of the logo); also used as the header brand icon. |
| `wwwroot/404.html` | Common not-found page (English, root-relative links) using the shared stylesheet and `header-common.html`. |
| `wwwroot/.htaccess` | Apache config for production on `dm7wb.de` (confirmed live 2026-10-23): `ErrorDocument` for 404 and 403 (both serve `404.html` for now — a separate 403 page can be added later), an HTTPS redirect via mod_rewrite (safe because Cloudflare is DNS only — a proxied "Flexible" SSL mode would loop), a `302` redirect for the path `/` only by the first `Accept-Language` entry (`de` → `/de/`, `en` → `/en/`; everything else gets the landing page; `Vary: Accept-Language` on the response), `Options -Indexes`, `DirectoryIndex`, `AddDefaultCharset UTF-8`, caching headers (HTML/firmware/XML revalidate, versioned CSS/JS/images cache for a year — see [Caching and Cache Busting](#caching-and-cache-busting)) and security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Content-Security-Policy` with `frame-ancestors 'none'`, `Permissions-Policy` disabling camera/mic/geolocation but keeping `serial`, and `Strict-Transport-Security` with a short `max-age`). The flasher pages get the `style-src 'self' 'unsafe-inline'` CSP exception via a `<FilesMatch>` block that matches by file name in every language folder (a flasher page with another name in some language must be added to its pattern; the build warns). Applies **only** on Apache — it is copied to `dist/` but ignored by `npm run serve`. |

### Data Model (`data/projects.json`)

```json
{
  "id": "example-project",
  "title": { "de": "Beispielprojekt", "en": "Example Project" },
  "summary": { "de": "Ein Satz.", "en": "One-sentence description." },
  "tags": { "de": ["elektronik", "software"], "en": ["electronics", "software"] },
  "status": "fertig",
  "date": "2026-01",
  "links": { "repo": "https://example.com/repo", "demo": null },
  "image": "assets/img/example.webp",
  "featured": false
}
```

Field validation (enforced by the build, failures abort `npm run build`). The structure is defined in [`scripts/schemas/projects.schema.json`](scripts/schemas/projects.schema.json) and validated with `ajv`; language keys, unique ids, existing image and page files are checked in `scripts/lib/data.mjs`:

- `title`, `summary` and `tags` are objects keyed by language code. The default language is required; other languages are optional. A value that is missing or starts with `TODO` hides the project in that language and the build warns (`npm run create:project` writes `"TODO"` for every other language).
- `title` and `summary` are non-empty strings; `tags` are independent lists per language (not translations).
- `status` is one of the German keys: `in Arbeit`, `fertig`, `pausiert`, `veraltet`, `Konzept`, `abgebrochen`. Values contain spaces and capitals, so slugify before using one as a CSS hook. The label shown per language is `strings.<lang>.status[<key>]`; cards and headers carry the key as `data-status`.
- `featured` is a boolean.
- Drafts: a `title` starting with `DRAFT` in any language (e.g. `"DRAFT Yagi Antenna"`, case-sensitive) marks the project as a draft in all languages. Its pages are built and their `<lang>/proj/{id}.html` address works for testing (the title shows the prefix), but it is excluded from project lists, cards, the tag filter and `sitemap.xml`; the build warns once per draft. Remove the prefix to publish.
- `links` is an object; `repo` and `demo` are `null` or a valid http(s) URL (anything else fails the build).
- `tags` come from a fixed vocabulary per language, defined in `projects.schema.json` (`tags.properties.<lang>.items.enum`): `de` = `elektronik`, `software`, `roehren`, `esp32`, `stromversorgung`; `en` = `electronics`, `software`, `tubes`, `esp32`, `power-supply`. They must not repeat within a language. The build and `npm run create:project -- … --tags` reject other tags; a new tag or language is added to that list first.
- `image` is a relative path that resolves inside `wwwroot/`; `../` segments and absolute paths are rejected.
- `id` values are unique across `projects.json` and `ham.json` (a shared id fails the build), so the `parent` of a module is unambiguous.
- Every project needs the page `de/proj/{id}.html`; other languages use `<lang>/proj/{id}.html` or the mapped name from `data/pages.json`.

Adding a project means `npm run create:project` (entry plus pages in all languages). Cards, filter, page title and page header are generated by the build. The project header's **Source** button (from `links.repo`) renders with the Github mark (`assets/icons/GitHub_Invertocat_White.svg`) as a leading badge; the **Demo** button (from `links.demo`) stays a plain text button. Omit the link to hide its button.

### Ham Radio Pages (`data/ham.json`)

A second collection next to the projects: `wwwroot/<lang>/hamradio.html` lists the ham radio pages (antennas, transceivers, contests, …) as a compact list with a tag filter instead of cards.

```json
{
  "id": "t2lt-antenna",
  "title": { "de": "T2LT Antenne", "en": "TODO" },
  "summary": { "de": "Ein Satz.", "en": "TODO" },
  "tags": { "de": ["antenne"], "en": [] },
  "date": "2026-10"
}
```

- Required: `id`, `title`, `summary`, `tags`, `date` (same rules as in `projects.json`, schema [`scripts/schemas/ham.schema.json`](scripts/schemas/ham.schema.json)). Optional: `status`, `links`. No `image` and no `featured` (the list shows no images). A `DRAFT` title prefix marks a draft like for projects (page built, not listed).
- Tags come from a fixed vocabulary per language, defined in `ham.schema.json` (`tags.properties.<lang>.items.enum`): `de` = `antenne`, `transceiver`, `contest`, `funkbetrieb`, `messtechnik`, `diy`; `en` = `antenna`, `transceiver`, `contest`, `operating`, `measurement`, `diy`. The build and `npm run create:afu -- … --tags` reject other tags; a new tag or language is added to that list first.
- Pages live in the ham collection folder of each language: `de/afu/{id}.html`, `en/ham/{id}.html` (folder key `ham`, names from `data/folders.json`; or a mapped name from `data/pages.json`, where every path must lie in the ham folder of its language). The default-language page is required; a `TODO` or missing translation hides the entry in that language, like projects.
- A ham page uses the same structure as a project page (`{{projectTitle}}`, `{{projectSummary}}`, `@project-header`, layouts from the project template) with the back link `<a href="{{langRoot}}{{hamPage}}">{{t:backToHam}}</a>` (`{{hamPage}}` resolves per language, see Build-time Templating).
- Ham entries do not appear on `projects.html`, the home page or in the project tag filter.
- Adding a ham page: `npm run create:afu -- "Name" "Brief" --tags a,b` (entry plus pages in all languages), replace the placeholder body, run `npm run build`.

### Module Pages (`data/modules.json`)

A project or ham entry (e.g. SynPLC, ModLab) can have module pages below its overview page, one level deep:

```
de/proj/synsps.html            # overview page (project synsps)
de/proj/synsps/netzteil.html   # module page
en/proj/synplc.html            # overview page, mapped name (data/pages.json)
en/proj/synplc/netzteil.html   # module folder follows the page name of its language
de/afu/t2lt.html, de/afu/t2lt/balun.html   # ham entry with a module (mapped collection folder)
```

```json
{
  "parent": "synsps",
  "id": "netzteil",
  "title": { "de": "Netzteil", "en": "TODO" },
  "summary": { "de": "Ein Satz.", "en": "TODO" },
  "status": "in Arbeit",
  "date": "2026-09",
  "image": "assets/img/placeholder.svg"
}
```

- **Location**: `<lang>/<folder>/<parent page>/<module>.html`. `<folder>` is the collection folder of the parent in that language (`proj/`, `afu` / `ham/`); the module folder is named like the parent's page in that language (mapped names from `data/pages.json` included). Deeper nesting and module folders without their overview page fail the build; renaming an overview page in `pages.json` moves its module folder (the build names the folder to rename).
- **Data**: all fields required (schema [`scripts/schemas/modules.schema.json`](scripts/schemas/modules.schema.json)). `parent` is a project or ham id (both files are searched); `id` is lowercase, hyphenated and unique per parent and is the default-language file name; `status`, `date` and `image` follow the project rules; the file order is the order of previous/next. `title`/`summary` follow the language rules of projects (default language required; `TODO` or missing hides the module there and warns); a `DRAFT` title prefix marks a draft module (page built, skipped by previous/next and the sitemap).
- **Visibility**: a module is shown in a language only where its parent and the module itself are (texts and page present). Hidden module pages are not built; the language selector and `hreflang` pair module pages only where both versions are shown. Module pages without a `modules.json` entry or of an unknown parent fail.
- **File names**: the same name in every language at first; rename one per language with a module group in `data/pages.json` (`{ "de": "proj/synsps/netzteil.html", "en": "proj/synplc/power-supply.html" }`; only module pages, each in the module folder of its language).
- **Page**: `templates/module-template.html` (see [Project Write-up Template](#project-write-up-template)). `@module-header` shows the parent title as `h1` and the module title as `h2`; `@module-nav` at the top and the bottom links back to the overview page and to the previous/next module. UI strings `prev`/`next` in `data/strings.json`.
- **Overview page**: modules are linked by hand-written links or sections on the overview page of each language, relative to it: `<a href="synsps/netzteil.html">…</a>` (German), `<a href="synplc/netzteil.html">…</a>` (English). The build warns about a shown, non-draft module that its overview page does not link. Project cards, listings and the tag filter stay unchanged.
- **Sitemap and Open Graph**: module pages are listed with `lastmod` from git (draft modules and all modules of a draft parent are left out); `og:image` is the module image, for an SVG the parent image, then the default image.
- **Commands**: `npm run create:project -- --module <parent-id> "Name" "Brief" [--status <value>] [--dry-run]` (`create:afu` for ham entries; the parent must be in the command's collection) derives the id from the name, refuses an existing module or page, creates the module folder per language if missing, copies the template into every language whose overview page exists and appends the entry (other languages `TODO`, `date` = current month, placeholder image, `status` default `in Arbeit`; `--tags`, `--featured` and `--repo` are rejected). It prints the overview links to add. `npm run remove:project -- --module <parent-id> <module-id>` (`remove:afu`) removes a module; an entry with modules cannot be removed.

### Other Data Files

| File | Content |
| --- | --- |
| `data/strings.json` | `{ "<lang>": { … } }`: UI strings per language (count words, labels, skip link, menu, aria labels, the connector word `projectLinkFor`, quote marks, `status` labels, ham list strings `hamCountSingular`/`hamCountPlural`/`noHamPages`/`backToHam`, module navigation `prev`/`next`, table of contents heading `toc`). Every language needs every key; `status` needs one label per status value. Rendered via `{{t:key}}` and the directives. |
| `data/ham.json` | Ham radio page entries, see [Ham Radio Pages](#ham-radio-pages-datahamjson). |
| `data/modules.json` | Module pages below a project or ham entry, see [Module Pages](#module-pages-datamodulesjson). Optional; `[]` without modules. |
| `data/nav.json`, `data/footer-nav.json` | See [Navigation](#navigation-datanavjson). |
| `data/pages.json` | Groups of the same page under different file names per language, see [Languages](#languages). `[]` when all pages pair by identical path. |
| `data/folders.json` | Collection folder names per language (`{ "ham": { "de": "afu" } }`), see [Languages](#languages). Optional; unmapped languages use the key. |
| `data/code-languages.json` | Syntax highlighting rules per code language, keyed by the `data-lang` value (lowercase, hyphenated; shipped: `c`, `cpp`, `js`, `python`, `bash`, `ca65`). Per language: `keywords` (required, whole words), `ignoreCase` (keywords only), `lineComment` (prefixes such as `//`, `#`, `;`), `blockComment` (pairs such as `["/*", "*/"]`), `strings` (single-character quotes; a string ends at the line end, `\` escapes), `number` and `word` (JavaScript regex sources; defaults: decimal/float/`0x`/`0b` numbers and `[A-Za-z_]\w*` words; e.g. `#?[A-Za-z_]\w*` makes `#include` a keyword, `\$[\da-fA-F]+\|%[01]+` matches 6502 numbers; double every backslash in JSON). Matching order: comment, string, number, word. Add a language by adding an entry; invalid or empty-matching patterns fail the build. Optional; a missing file means no highlighting. |
| `data/site.json` | See [Site Config](#site-config-datasitejson). |
