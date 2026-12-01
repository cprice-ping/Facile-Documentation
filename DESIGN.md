---
name: Facile Docs — The Andon Board
description: Factory-floor light for the Facile documentation — warm paper, ink, Ping crimson, mono machine-voice for anything the stack reports.
world: "andon-board"
colors:
  paper: "#f4f2ec"
  card: "#ffffff"
  steel: "#eceae2"
  ink: "#191d1f"
  ink-2: "#4c5457"
  ink-3: "#666f72"
  line: "#d9d6cc"
  line-soft: "#e6e3d9"
  green: "#e8114b"
  green-deep: "#b00d3a"
  green-wash: "rgba(232, 17, 75, 0.12)"
  amber: "#d9930d"
  red: "#c23b2e"   # vermilion — faults/errors only, never brand
  blue: "#1f5fa8"
  lamp-off: "#c8c5bb"
  bar: "#191d1f"
  bar-ink: "#f4f2ec"
  field-ground: "#fbfaf7"
typography:
  display:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "46px"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontWeight: 800
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, 'Courier New', monospace"
    fontSize: "11.5px"
    fontWeight: 600
    letterSpacing: "0.12em"
    lineHeight: 1.7
  mono-report:
    fontFamily: "IBM Plex Mono, ui-monospace, 'Courier New', monospace"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.02em"
    lineHeight: 1.7
rounded:
  sm: "4px"
  md: "6px"
  button: "5px"
spacing:
  panel: "28px"
  field-gap: "14px"
---

# The Andon Board — documentation surface

## Thesis

The Facile family is one factory; the docs are its printed manual. Same paper, ink, and
crimson as the Deployer and Apps — but where those surfaces are the *machine* (lamps,
logs, go-stations), the docs are the *engineer's handbook* lying open on the workbench:
printed forms, stamped labels, hairline rules, generous margins for dense reference prose.

## Signature treatments

- **Factory bar** (66px ink bar): crimson F-badge, FACILE wordmark, mono page-title chip
  right — identical to the sibling repos.
- **Lane cards**: white cards, 1px line border, **4px crimson top rail**, 6px radius,
  flat offset shadow. The sidebar nav is a lane card labeled THE MANUAL in mono caps.
- **Mono machine-voice**: panel labels, nav section labels, dates, `kbd`-ish chips, table
  headers (11.5px/0.12em caps) — IBM Plex Mono. Code blocks are the machine's stamped
  report: field-ground `#fbfaf7`, 1px line border, mono 13px/1.7.
- **Printed-form hairlines**: dashed `--line` separators between nav groups and list
  items; solid hairlines for table rows.
- **Crimson discipline**: brand/active/action only (active nav item, links, rails,
  badge). Amber warn, vermilion fault — content pages rarely earn either.
- **Tables**: printed ledger — mono caps headers on steel wash, 1px solid row hairlines,
  no vertical rules, no zebra.
- **Blockquote**: paper-note — field-ground wash, crimson left rail (the manual's
  "margin note").

## Layout

- 66px factory bar, full width.
- Content wrap max 1400px; sidebar lane 300–340px sticky under the bar; content lane
  flex. Single-lane pages (release lists) center a 860px card.
- Radii 4–6px, flat offset shadows only, never glows. Motion: one 420ms settle on the
  lane, 140ms state transitions, `prefers-reduced-motion` honored.
