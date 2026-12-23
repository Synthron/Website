# todo.md — Open Work

Open tasks only: finished items are deleted, not ticked. Every item has an ID: `Uxx` items need content, decisions or server access from the owner (agents skip them and ask instead, see `AGENTS.md` → Workflow); `Axx` items are agent tasks. IDs are never reused; new items take the next free number. Background on finished features and standing decisions is in [`README.md`](README.md).

## Content (User)

Agents never write or translate site content. The build warns about every leftover placeholder (`TODO`, `TODO_…`, "Placeholder paragraph").

### build deployment

`npm run build:clean` flags:
- `npm run build:clean -- --terminal` for terminal easter egg
- `npm run build:clean -- --winter` for winter easter egg
- `npm run build:clean -- --no-img` for not deploying unused images

full build:
`npm run build:clean -- --terminal --winter --no-img`

## Topics (Agent)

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
