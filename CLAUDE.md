# Lab Next Door: instructions for Claude

Lab Next Door is a static GitHub Pages site (live at https://kamer79.github.io/labnextdoor/) about a home lab: smart home, IoT, ESP32 and 3D printing. It's published from `main`, with no build step. This repository is **public**: everything committed here is visible to anyone.

## Working with the owner

- The owner is not a terminal user. Give step-by-step, explained instructions with real values, never generic placeholders. If information is missing, ask.
- Accuracy over helpfulness: say when something is uncertain, never invent facts, sources, API names or quotes, and remind them when a topic may have changed since your knowledge cutoff.
- Before asking a question, check this file, the repository and past sessions (if a session search tool is available) for the answer.
- Explain what a change does before or as you make it, and report test results honestly, including mistakes.

## Privacy rules (strict)

Post only generic information, never details of the owner's real setup. Never publish, on the site, in commits, PR text or this repository:
- IP addresses, ports, private URLs or tokens
- host, machine, node or VM names, user names or passwords
- personal device models (phones, tablets, laptops)
- the owner's email address
- a PayPal or donation link: support links stay in the apps, never on the website

Generic product names are fine (for example Proxmox, Home Assistant, Jellyfin, Immich, Penpot, ESP32). Floor numbers in the water-valve story were approved. Before every commit, scan the diff for anything that looks like an IP address, a port, a machine name or an email address.

## Brand rules

- Palette: navy `#0D1B2A`, deep blue `#1C3F6E`, blue `#378ADD`, orange `#F5800A`, off-white `#F2F4F7`. **No green in the identity.**
- Font: Inter, self-hosted in `assets/fonts/`.
- Labels and small headings in sentence case, not ALL CAPS.
- Reading text never sits on the bare circuit background: it goes in a card (86% opaque, `rgba(17,36,59,.86)`) or on the soft dark patch (see `.page-body > .lead::before` in `css/components.css`).
- More detail: `docs/brand/brand-guidelines.md`.

## Site structure

- Pages: `index.html` (six cards), `everyday/`, `projects/` (index plus 7 project pages), `notes/` (Lessons learned), `videos/`, `journey/`, `about/`, `404.html`.
- `404.html` uses absolute `/labnextdoor/...` paths, so it looks unstyled locally unless served from the parent folder.
- `js/circuit-background.js` draws the animated circuit behind every page, with the "Play with the circuit" button and panel. With reduced motion, the circuit starts still and the visitor can press Play.
- `projects/maps/*.html` are generated interactive diagrams. After regenerating them, re-add this line just before `</head>` in each file, to hide the diagram tool's own feedback menu:
  `<style>/* Lab Next Door: hide the diagram tool's own feedback menu */.page-feedback{display:none!important}</style>`
  Keep the "Open full screen" links as `maps/<name>.html?theme=dark`. Don't use `embed=1` there, because that view has no detail panel.
- Picture prompts and status: `docs/image-prompts.md`. New illustrations are flat vector drawings in the brand colours, made with Penpot (self-hosted) or drawn as SVG, with no text or logos.

## Every update: version bump

The current version is in `README.md` ("Current version"). For each change set, bump the patch number (for example v0.3.5 → v0.3.6):
1. In every HTML file: the footer `vX.Y.Z · updated <Month Year>`, and every `?v=X.Y.Z` on CSS and JS links.
2. `CHANGELOG.md`: add a new `## vX.Y.Z — <short title>` entry above the previous one, in plain language.
3. `docs/versions/CHANGELOG.md`: the same entry, at the top under `# Changelog`.
4. `docs/versions/VERSION.md`: line 1 `# Version X.Y.Z`, line 3 a one-sentence description.
5. `README.md`: "Current version: vX.Y.Z".

## Testing before every pull request

- Serve the parent folder, so `/labnextdoor/` paths work: `cd .. && python3 -m http.server 8123`, then open `http://localhost:8123/labnextdoor/`.
- Check with a real browser (Playwright, if available) at desktop width (about 1440 px) and phone width (390 px):
  - no page errors and no broken links or images
  - no sideways scrolling on phones
  - every image has `alt` text
  - text is readable over the circuit
  - for circuit changes, test with reduced motion both on and off
- Stop the local server afterwards.

## Git and pull request routine

1. Work on the session's assigned branch, then commit and push.
2. Offer a pull request, and open it when the owner says so ("Open pull request", "Pull", "Do it").
3. The owner merges on GitHub and replies "Done". Confirm with the GitHub API that the PR shows `merged: true` before anything else. If it's still open, tell them, and remind them that **Confirm merge** is a second click.
4. Wait for the live site to show the new version, then check the change there.
5. Reset the working branch to the new `main`, only after the merge is confirmed.

`main` is protected (no deletion, no force-push).

## On hold or waiting on the owner

- **WLED card:** on hold until WLED is connected to Home Assistant.
- **Claude Code + Home Assistant** (Home Automation page): labelled "in testing" and read-only. Change it to "working" only after the owner confirms it answers correctly.
