# todo.md — Open Work

Open tasks only: finished items are deleted, not ticked. Every item has an ID: `Uxx` items need content, decisions or server access from the owner (agents skip them and ask instead, see `AGENTS.md` → Workflow); `Axx` items are agent tasks. IDs are never reused; new items take the next free number. Background on finished features and standing decisions is in [`README.md`](README.md).

## Content (User)

Agents never write or translate site content. The build warns about every leftover placeholder (`TODO`, `TODO_…`, "Placeholder paragraph").

## Topics (Agent)

- [ ] **A57** Add an optional winter theme with electronic component symbols falling slowly over the page.
	- Activate only with the exact URL parameter `?css=winter`; preserve it on internal HTML-page links using the existing theme conventions, without cookies or storage. Unknown values and pages without the parameter retain the default appearance; keep the terminal theme working.
	- Use recognisable standard circuit symbols, such as a resistor, capacitor, diode and transistor, as small, locally hosted graphics. Render them in a subtle grey that remains visible in both light and dark colour schemes; adjust colour or opacity per scheme if needed.
	- Animate a bounded number of symbols across a fixed viewport overlay above the content, with varied positions and slow speeds. Keep the effect restrained, reduce its density on small screens, prevent horizontal overflow and do not obstruct mouse, touch or keyboard interaction.
	- Mark the overlay as decorative and hide it from assistive technology. Disable the effect for `prefers-reduced-motion`, including changes to that preference while the page is open; pause animation in background tabs. With JavaScript disabled, retain the normal usable page.
	- Use the existing vanilla JavaScript, CSS, asset and build conventions; account for the bundled stylesheet and cache busting. Do not introduce external requests, runtime dependencies, tracking or CSP exceptions.
	- Add focused browser tests for activation, internal navigation, terminal-theme regression, both colour schemes, reduced motion, interaction and responsive overflow. Run the existing build, check, unit, lint and end-to-end verification; inspect the effect at 320px, 768px and 1280px.
	- Document activation, accessibility behaviour, new files and the optional decorative animation exception alongside the existing terminal theme in `README.md`.

## Topics (User)

### General Projects

| Project                    | Page created | Page written | Page translated |
| -------------------------- | :----------: | :----------: | :-------------: |
| DCF77 Uhr                  | [x]          | [ ]          | [ ]             |
| SynPLC (mit Unterseiten)   | [ ]          | [ ]          | [ ]             |
| ↳ CPU                      | [ ]          | [ ]          | [ ]             |
| ↳ CPU Piggyback            | [ ]          | [ ]          | [ ]             |
| ↳ DI                       | [ ]          | [ ]          | [ ]             |
| ↳ DO                       | [ ]          | [ ]          | [ ]             |
| ↳ AI                       | [ ]          | [ ]          | [ ]             |
| ↳ AO                       | [ ]          | [ ]          | [ ]             |
| ↳ XT                       | [ ]          | [ ]          | [ ]             |
| ModLab (mit Unterseiten)   | [ ]          | [ ]          | [ ]             |
| ↳ Main                     | [ ]          | [ ]          | [ ]             |
| ↳ Backplane                | [ ]          | [ ]          | [ ]             |
| ↳ Bus Termination          | [ ]          | [ ]          | [ ]             |
| ↳ LNT                      | [ ]          | [ ]          | [ ]             |
| ↳ SMPS                     | [ ]          | [ ]          | [ ]             |
| ↳ Function Generator       | [ ]          | [ ]          | [ ]             |
| ↳ Load                     | [ ]          | [ ]          | [ ]             |
| ↳ Diode Tester             | [ ]          | [ ]          | [ ]             |
| ↳ Power Monitor            | [ ]          | [ ]          | [ ]             |
| 6502 SBC (mit Unterseiten) | [ ]          | [ ]          | [ ]             |
| ↳ Hardware                 | [ ]          | [ ]          | [ ]             |
| ↳ Software                 | [ ]          | [ ]          | [ ]             |
| ↳ Inbetriebnahme           | [ ]          | [ ]          | [ ]             |
| S65 (mit Unterseiten)      | [ ]          | [ ]          | [ ]             |
| Röhrenverstärker 6L6       | [x]          | [x]          | [x]             |
| Gitarrenverstärker         | [x]          | [ ]          | [ ]             |
| Modular 6502               | [ ]          | [ ]          | [ ]             |
| Plantomation               | [ ]          | [ ]          | [ ]             |
| ↳ V1                       | [ ]          | [ ]          | [ ]             |
| ↳ V2                       | [ ]          | [ ]          | [ ]             |
| 3D-Drucker?                | [ ]          | [ ]          | [ ]             |
| Kalkulationsprogramm       | [ ]          | [ ]          | [ ]             |

### AFU

| Project                    | Page created | Page written | Page translated |
| -------------------------- | :----------: | :----------: | :-------------: |
| Moxon Dual Band            | [x]          | [x]          | [x]             |
| QMX Mikro Kapsel           | [x]          | [x]          | [x]             |
| Endfed mit Spule           | [x]          | [ ]          | [ ]             |
| 5+8ele Yagi und SCAD Teile | [ ]          | [ ]          | [ ]             |
| QMX Tuner                  | [ ]          | [ ]          | [ ]             |
| QMX 10W Upgrade            | [ ]          | [ ]          | [ ]             |
| Signal Stick               | [ ]          | [ ]          | [ ]             |
| SCAD Balun-Gehäuse (WIP)   | [ ]          | [ ]          | [ ]             |
