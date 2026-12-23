// Static site build CLI: wwwroot/ (source) -> dist/ (output).
// Node built-ins only. Resolves includes, {{tokens}} and @directives at build
// time, so the output needs no runtime fetch and no content updates.
// Logic lives in scripts/lib/; this file only orchestrates.

import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { DIST, ROOT, SRC, errors, exists, gitFirstAdded, gitLastModified, mapLimit, posix, shortHash, walk, warn, warnings } from './lib/util.mjs';
import { checkSharedIds, feedEntries, loadCodeLanguages, loadHam, loadModules, loadNav, loadPages, loadProjects, loadSite, loadStrings, localize } from './lib/data.mjs';
import { applyHighlighting } from './lib/highlight.mjs';
import { ogImageRel, renderFeed, renderOpenGraph, renderSitemap } from './lib/render.mjs';
import {
  applyCacheBusting, applyDirectives, applyIncludes, applyTokens, classifyPage, isFlasherPage, isUnpublishedPage,
  protectRaw, restoreRaw, versionCssUrls, versionJsImports,
} from './lib/pipeline.mjs';
import {
  checkAnchors, checkFirmwareManifests, checkFlasherHtaccess, checkFlasherScript, checkHtmlLang,
  checkHtmlRules, checkLanguageLinks, checkLinks, checkModuleLinks, checkOrphanPages, checkPlaceholderText,
  checkTranslationCoverage, checkUnusedAssets,
} from './lib/checks.mjs';

// Source-only folders/files that are not copied to dist/.
const SKIP_DIRS = new Set(['partials', 'data', 'templates']);
const SKIP_FILES = new Set(['.gitkeep']);
// Whole sub-trees that are not copied to dist/ (checked by path prefix).
const SKIP_PATHS = ['assets/firmware/dummy'];
// Warn once per missing Open Graph image.
const warnedOgImages = new Set();
// Parallel git processes for sitemap lastmod lookups.
const GIT_CONCURRENCY = 8;
// Non-HTML files that also go through the token pass.
const TEMPLATE_FILES = new Set(['robots.txt']);
const CSS_BUNDLE = 'css/site.css';
const CSS_SOURCE_FILES = [
  'css/base.css',
  'css/layout.css',
  'css/components.css',
  'css/winter.css',
  'css/responsive.css',
  'css/terminal.css',
];

function bundleSources({ clean, winter, terminal }) {
  const includeWinter = !clean || winter;
  const includeTerminal = !clean || terminal;
  return [
    'css/base.css',
    'css/layout.css',
    'css/components.css',
    ...(includeWinter ? ['css/winter.css'] : []),
    'css/responsive.css',
    ...(includeTerminal ? ['css/terminal.css'] : []),
  ];
}

const isSkipped = (rel) => SKIP_DIRS.has(rel.split('/')[0]) || SKIP_PATHS.some((prefix) => rel === prefix || rel.startsWith(`${prefix}/`)) || SKIP_FILES.has(rel) || SKIP_FILES.has(path.posix.basename(rel));
// Our own ES modules (js/main.js, nav.js, projects.js) get their relative
// import specifiers versioned. js/vendor/ internals are left as-is.
const isOwnJs = (rel) => rel.startsWith('js/') && !rel.startsWith('js/vendor/') && rel.endsWith('.js');

// Version map (wwwroot-relative path -> ?v= hash) for every file that ends up
// in dist/. Non-text files are versioned by their raw bytes; CSS and our own
// JS embed versions of referenced files, so their output content is hashed
// instead of the source. The module graph is acyclic, so iterating until the
// map stops changing converges deterministically.
async function computeVersions(files, cssBundleSources) {
  const versions = new Map();
  const outputs = new Map(); // rel -> processed text for css / own-js
  const textSources = new Map(); // rel -> raw source for css / own-js
  for (const rel of files) {
    const buf = await readFile(path.join(SRC, rel));
    if (rel.endsWith('.css') || isOwnJs(rel)) textSources.set(rel, buf.toString('utf8'));
    versions.set(rel, shortHash(buf));
  }
  for (let pass = 0; pass < 10; pass += 1) {
    let changed = false;
    for (const [rel, source] of textSources) {
      const output = rel.endsWith('.css') ? versionCssUrls(source, rel, versions) : versionJsImports(source, rel, versions);
      const hash = shortHash(output);
      if (hash !== versions.get(rel)) changed = true;
      versions.set(rel, hash);
      outputs.set(rel, output);
    }
    const cssBundle = cssBundleSources.map((rel) => outputs.get(rel)).join('\n');
    const cssBundleHash = shortHash(cssBundle);
    if (cssBundleHash !== versions.get(CSS_BUNDLE)) changed = true;
    versions.set(CSS_BUNDLE, cssBundleHash);
    outputs.set(CSS_BUNDLE, cssBundle);
    if (!changed) break;
  }
  return { versions, outputs };
}

function bundleStylesheets(html, cssBundleSources) {
  let inserted = false;
  const bundled = html.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!/\brel="stylesheet"/i.test(tag)) return tag;
    const hrefMatch = tag.match(/\bhref="([^"]+)"/i);
    if (!hrefMatch) return tag;
    const href = hrefMatch[1];
    const pathname = href.split(/[?#]/)[0].replaceAll('\\', '/');
    const source = CSS_SOURCE_FILES.find((candidate) => pathname.endsWith(candidate));
    if (!source) return tag;
    if (!cssBundleSources.includes(source)) return '';
    if (inserted) return '';
    inserted = true;
    const bundleHref = `${href.slice(0, href.lastIndexOf('/') + 1)}site.css`;
    return tag.replace(hrefMatch[0], `href="${bundleHref}"`);
  });
  return bundled.replace(/^[\t ]+(?=\r?$)/gm, '');
}

async function removeUnusedImages(pages, css) {
  const pageText = `${pages.map(([, html]) => html).join('\n')}\n${css}`;
  const images = (await walk(DIST)).filter((rel) => rel.startsWith('assets/img/') && !pageText.includes(rel));
  await Promise.all(images.map((rel) => rm(path.join(DIST, rel), { force: true })));
}

async function build({ check = false, clean = false, winter = false, terminal = false, noImg = false } = {}) {
  const cssBundleSources = bundleSources({ clean, winter, terminal });
  const site = await loadSite();
  const { defaultLang } = site;
  const pageIndex = await loadPages(site);
  const pageDir = pageIndex.dir;
  const collections = { projects: await loadProjects(site, pageIndex), ham: await loadHam(site, pageIndex) };
  checkSharedIds(collections);
  const modules = await loadModules(site, pageIndex, collections);
  const navs = await loadNav('nav.json', site);
  const footerNavs = await loadNav('footer-nav.json', site);
  const stringsByLang = await loadStrings(site);
  const codeLanguages = await loadCodeLanguages();
  // Everything a page needs in its own language; `lang` is merged into the
  // strings for formatDate().
  const perLang = Object.fromEntries(site.languages.map(({ code }) => [code, {
    lists: {
      ...Object.fromEntries(Object.entries(collections).map(([name, entries]) => [name, entries.map((entry) => localize(entry, code)).filter(Boolean)])),
      modules: modules.map((module) => localize(module, code)).filter(Boolean),
    },
    nav: navs[code] ?? [],
    footerNav: footerNavs[code] ?? [],
    strings: { ...stringsByLang[code], lang: code },
  }]));
  await checkFirmwareManifests();
  // Collection name -> id -> entry.
  const byId = Object.fromEntries(Object.entries(collections).map(([name, entries]) => [name, new Map(entries.map((entry) => [entry.id, entry]))]));
  const projectByRel = new Map(); // page path -> localized project or ham entry
  const moduleByRel = new Map(); // module page path -> { draft } (module or parent draft)
  const moduleLinks = []; // [overview page, module page] of visible non-draft modules
  const infoByRel = new Map(); // page path -> { lang, pagePath, isCommon }

  const partials = {};
  for (const file of await walk(path.join(SRC, 'partials'))) {
    partials[path.basename(file, '.html')] = (await readFile(path.join(SRC, 'partials', file), 'utf8')).trim();
  }

  if (!check) {
    await rm(DIST, { recursive: true, force: true });
    await mkdir(DIST, { recursive: true });
  }

  const files = (await walk(SRC)).filter((rel) => !isSkipped(rel));
  const { versions, outputs } = await computeVersions(files, cssBundleSources);
  if (!check) {
    const bundlePath = path.join(DIST, CSS_BUNDLE);
    await mkdir(path.dirname(bundlePath), { recursive: true });
    await writeFile(bundlePath, outputs.get(CSS_BUNDLE));
  }

  const prepared = new Map();
  for (const rel of files) {
    const from = path.join(SRC, rel);
    const to = path.join(DIST, rel);

    const isHtml = rel.endsWith('.html');
    if (!isHtml && !TEMPLATE_FILES.has(rel)) {
      if (check) continue; // validation only: nothing to write
      if (CSS_SOURCE_FILES.includes(rel)) continue;
      await mkdir(path.dirname(to), { recursive: true });
      // CSS and our own JS are rewritten (url/import cache busting) in dist/.
      if (outputs.has(rel)) await writeFile(to, outputs.get(rel));
      else await copyFile(from, to);
      continue;
    }

    const root = rel === '404.html' ? '/' : '../'.repeat(rel.split('/').length - 1);
    const source = await readFile(from, 'utf8');
    const page = classifyPage(rel, source, root, site, pageDir);
    const { lang } = page;
    const collection = page.pagePath === undefined ? undefined : pageIndex.collectionOf(lang, page.pagePath);
    const projectId = collection === undefined ? undefined : pageIndex.projectId(lang, page.pagePath);
    const rawProject = projectId === undefined ? undefined : byId[collection].get(projectId);
    const project = rawProject ? localize(rawProject, lang) ?? undefined : undefined;
    // Module pages (<folder>/<parent page>/<module>.html) carry their parent and module.
    const isModule = collection !== undefined && pageIndex.isModulePage(lang, page.pagePath);
    const moduleId = isModule ? pageIndex.moduleId(lang, page.pagePath) : undefined;
    const rawModule = isModule ? modules.find((entry) => entry.collection === collection && entry.parent === projectId && entry.id === moduleId) : undefined;
    const module = rawModule ? localize(rawModule, lang) ?? undefined : undefined;
    // A project page whose project is hidden in this language (TODO or missing
    // data, already warned about by the loader) is not built; module pages
    // also need their module.
    if (projectId !== undefined && !project && lang !== defaultLang) continue;
    if (isModule && !module && lang !== defaultLang) continue;
    if (clean && isHtml && isUnpublishedPage(source, project, module)) continue;

    prepared.set(rel, { source, page, root, projectId, rawProject, project, isModule, rawModule, module });
  }

  if (clean) {
    for (const [rel, { page, isModule }] of prepared) {
      if (isModule && !prepared.has(`${pageDir(page.lang)}/${pageIndex.parentPage(page.lang, page.pagePath)}`)) prepared.delete(rel);
    }
    for (const { code } of site.languages) {
      for (const [name, entries] of Object.entries(perLang[code].lists)) {
        perLang[code].lists[name] = entries.filter((entry) => {
          const file = name === 'modules'
            ? pageIndex.modulePage(code, entry.parent, entry.id, entry.folder)
            : pageIndex.projectPage(code, entry.id, name === 'ham' ? 'ham' : 'proj');
          return prepared.has(`${pageDir(code)}/${file}`);
        });
      }
    }
  }

  const pages = [];
  for (const [rel, { source, page, root, projectId, rawProject, project, isModule, rawModule, module }] of prepared) {
    const to = path.join(DIST, rel);
    const isHtml = rel.endsWith('.html');
    const { lang } = page;

    // Available language versions of this page; hidden projects and modules get none.
    const langVersions = page.pagePath === undefined ? [] : [...pageIndex.counterparts(lang, page.pagePath)]
      .filter(([code]) => projectId === undefined || (rawProject && Object.hasOwn(rawProject.title, code)))
      .filter(([code]) => !isModule || (rawModule && Object.hasOwn(rawModule.title, code)))
      .map(([code, file]) => ({ lang: code, rel: `${pageDir(code)}/${file}` }))
      .filter((version) => !clean || prepared.has(version.rel));

    const ctx = {
      rel,
      site,
      pages: pageIndex,
      versions: langVersions,
      lang,
      langRoot: page.langRoot,
      isCommon: page.isCommon,
      strings: stringsByLang[lang],
      // The 404 page can be served at any path, so its links must be root-relative.
      root,
      project,
      module,
    };
    const { lists, nav, footerNav, strings } = perLang[lang];
    const raw = [];
    let output = protectRaw(source, raw, rel);
    // Second pass protects raw blocks that came in through partials.
    output = protectRaw(applyIncludes(output, partials, rel), raw, rel);
    ctx.flasher = isFlasherPage(output);
    output = applyTokens(output, ctx);
    output = applyDirectives(output, ctx, lists, nav, footerNav, strings);
    output = bundleStylesheets(output, cssBundleSources);
    // Cache busting before raw blocks are restored, so code samples stay as-is.
    output = applyCacheBusting(output, rel, versions);
    output = restoreRaw(output, raw);
    // After the raw blocks are back, so code samples inside @raw are highlighted too.
    output = applyHighlighting(output, codeLanguages, rel);
    // Canonical + Open Graph tags go into every built page except 404.html
    // (never indexed). Until the OG image exists the image tag is omitted and
    // the build warns once.
    if (isHtml && rel !== '404.html') {
      const imageRel = ogImageRel(ctx.project, ctx.module);
      let imageUrl = '';
      if (await exists(path.join(SRC, imageRel))) {
        const hash = versions.get(imageRel);
        imageUrl = `${site.url}/${imageRel}${hash ? `?v=${hash}` : ''}`;
      } else if (!warnedOgImages.has(imageRel)) {
        warnedOgImages.add(imageRel);
        warn(`Open Graph image missing: wwwroot/${imageRel} (run \`npm run images\` to create the 1200×630 default PNG)`);
      }
      output = output.replace('</head>', renderOpenGraph(rel, output, site, imageUrl, { lang, versions: langVersions }) + '</head>');
    }
    if (project && !isModule) projectByRel.set(rel, project);
    if (module) {
      moduleByRel.set(rel, { draft: module.draft || Boolean(project?.draft) });
      if (!module.draft) moduleLinks.push([`${pageDir(lang)}/${pageIndex.parentPage(lang, page.pagePath)}`, rel]);
    }
    if (!check) {
      await mkdir(path.dirname(to), { recursive: true });
      await writeFile(to, output);
    }
    if (isHtml) pages.push([rel, output]);
    if (isHtml) infoByRel.set(rel, { lang, pagePath: page.pagePath, isCommon: page.isCommon });
  }

  if (!check && noImg) await removeUnusedImages(pages, outputs.get(CSS_BUNDLE));

  // In --check mode nothing was written, so resolve links against wwwroot/.
  const base = check ? SRC : DIST;
  // RSS feed per language (<lang>/feed.xml), written after the checks.
  const feedRel = (code) => `${pageDir(code)}/feed.xml`;
  const generated = new Set([...site.languages.map(({ code }) => feedRel(code)), CSS_BUNDLE]);
  for (const [rel, html] of pages) await checkLinks(rel, html, base, generated);

  checkOrphanPages(infoByRel, pageIndex, byId);
  checkModuleLinks(pages, moduleLinks);
  checkTranslationCoverage(site, pageIndex);
  checkLanguageLinks(pages, infoByRel, site, pageDir);
  await checkUnusedAssets(pages, outputs.get(CSS_BUNDLE));
  checkPlaceholderText(pages);
  checkAnchors(pages);
  for (const [rel, html] of pages) {
    checkHtmlRules(rel, html);
    checkHtmlLang(rel, html, infoByRel.get(rel));
    checkFlasherScript(rel, html);
  }
  const htaccessFile = path.join(SRC, '.htaccess');
  checkFlasherHtaccess(pages, await exists(htaccessFile) ? await readFile(htaccessFile, 'utf8') : '');

  if (site.url && !check) {
    // lastmod for non-project pages = last git commit date of the source
    // file; omitted when git is unavailable or the file is untracked.
    const lastmodByRel = new Map();
    const lastmodRels = pages.map(([rel]) => rel).filter((rel) => rel !== '404.html' && !projectByRel.has(rel));
    const lastmods = await mapLimit(lastmodRels, GIT_CONCURRENCY, gitLastModified);
    lastmodRels.forEach((rel, index) => { if (lastmods[index]) lastmodByRel.set(rel, lastmods[index]); });
    await writeFile(path.join(DIST, 'sitemap.xml'), renderSitemap(pages, site.url, projectByRel, lastmodByRel, moduleByRel));

    // Feed items: pubDate = date the page source was first committed
    // (today while uncommitted), else the entry date.
    for (const { code } of site.languages) {
      const items = await Promise.all(feedEntries(code, perLang[code].lists, pageIndex).map(async ({ entry, title, rel }) => ({
        title,
        url: `${site.url}/${rel}`,
        summary: entry.summary,
        date: await gitFirstAdded(rel) ?? `${entry.date}-01`,
        tags: entry.tags,
      })));
      await writeFile(path.join(DIST, feedRel(code)), renderFeed({
        title: site.name,
        description: stringsByLang[code].feedDescription,
        lang: code,
        homeUrl: `${site.url}/${pageIndex.base(code)}`,
        feedUrl: `${site.url}/${feedRel(code)}`,
        items,
      }));
    }
  }
  return pages.length;
}

// --check: validate everything, write nothing (used by `npm run check` and
// the pre-commit hook). Errors print like a normal build and exit non-zero.
const flags = new Set(process.argv.slice(2));
const knownFlags = new Set(['--check', '--clean', '--winter', '--terminal', '--no-img']);
const unknownFlags = [...flags].filter((flag) => !knownFlags.has(flag));

const check = flags.has('--check');
const clean = flags.has('--clean');
const winter = flags.has('--winter');
const terminal = flags.has('--terminal');
const noImg = flags.has('--no-img');

try {
  if (unknownFlags.length > 0) throw new Error(`Unknown build flag(s): ${unknownFlags.join(', ')}`);
  if ((winter || terminal || noImg) && !clean) throw new Error('--winter, --terminal and --no-img require --clean');
  const count = await build({ check, clean, winter, terminal, noImg });
  if (errors.length > 0) {
    console.error(`Build failed with ${errors.length} error(s):`);
    errors.forEach((message) => console.error(`  - ${message}`));
    process.exit(1);
  }
  if (warnings.length > 0) {
    console.error(`${warnings.length} warning(s):`);
    warnings.forEach((message) => console.error(`  - ${message}`));
  }
  console.log(check
    ? `Checked ${count} page(s), no output written.`
    : `Built ${count} page(s) into ${posix(path.relative(ROOT, DIST))}/`);
} catch (error) {
  console.error(`Build failed: ${error.message}`);
  process.exit(1);
}
