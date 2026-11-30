# Nexus Prime Realty

The website for **Nexus Prime Realty**, a builder of homes, commercial buildings and interiors in Kutch, Gujarat (Bhuj and Mundra).

Live at **[nexusprimerealty.com](https://nexusprimerealty.com)**.

The front page is an interactive 3D experience. A logo splash fades into a 20-floor tower that assembles itself in a small living city. Visitors pick a floor, the floors above lift away to reveal four furnished flats, and a tap on a flat flies the camera inside at eye level. Every change of view is one continuous camera move with no cuts. Below the 3D hero sit the regular sections: how we work, projects, interiors, locations and the enquiry form.

---

## Quick start

Needs Node 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Type-check the Astro templates |

---

## How it goes live

```
aurea-redesign (source)  ──push──▶  GitHub Action builds  ──▶  main (built files)  ──▶  Hostinger → public_html
```

- **Work on `aurea-redesign`.** That branch holds the source code.
- **`main` holds build output only.** The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push to `aurea-redesign`. It runs `npm run build` and adds `dist/` to `main` as a normal commit. Never force-push `main`: Hostinger updates with `git pull`, which refuses rewritten history and silently keeps the old site. Don't edit `main` by hand either, because the next build replaces its files.
- **Hostinger deploys `main`** into `public_html` (Websites → the site → Advanced → Git). If a build reaches `main` but the live site doesn't change, click **Redeploy** there: Hostinger's auto-deploy doesn't always react to pushes made by GitHub Actions.
- **Rolling back:** re-run an older workflow run, or push a revert to `aurea-redesign`. The original static site, before the Astro move, is kept at the tag `old-static-site`. Earlier design stages are tagged `before-redesign`, `before-beige-update` and `before-unslop-header`.

---

## The 3D front page

All of it is plain Three.js generated in code. No model files are loaded, so there is nothing to export from Blender and nothing to keep in sync.

| File | Responsibility |
| --- | --- |
| [`src/components/Explorer.astro`](src/components/Explorer.astro) | Markup: splash, brand panel, floor card, floor and flat controls, no-WebGL fallback photo |
| [`src/lib/tower-explorer.js`](src/lib/tower-explorer.js) | Scene setup, flat layouts, camera flights, modes (tower → floor → flat), input, render loop |
| [`src/lib/tower-models.js`](src/lib/tower-models.js) | The models: shape helpers, canvas textures, the city (roads, traffic, trees, lamps, blocks), and the furniture for every room |
| [`src/lib/three-parts.js`](src/lib/three-parts.js) | The only Three.js imports used, so the bundle leaves the rest out |
| [`src/styles/sections/explorer.css`](src/styles/sections/explorer.css) | Splash, brand panel and all overlay UI |

**Flow.** The splash holds for at least 1.8 s, and until the 3D is ready, then fades out while the floors drop into place. In the building view, hovering or tapping highlights a floor, and clicking it (a second tap on touch) enters the floor. **Back** and **Esc** reverse each step.

**Changing the flats.** Room layouts are data in `LAYOUTS` at the top of `tower-explorer.js`. Each room is a rectangle in metres, and walls, doors, windows and balcony rails are generated from that grid. The `big` and `small` layouts are shared by the four flats on every floor (`LAYOUT_OF`). The standing spot and viewing direction for each room's button are in `VIEW`.

**Changing the furniture.** Each room type has its own block in `furnish()` in `tower-models.js`. Shapes come from a small kit (`box`, `rbox` for rounded boxes, `cyl`, `sph`, `tor`, `grp`). Colours come from the shared materials, so the **Warm / Nordic / Dark** switcher restyles everything at once. The palettes are in `STYLES`.

**Performance.**
- Static meshes are merged into one mesh per material ("bake"), so the whole city, each tower floor and each flat cost a few draw calls.
- Trees, lamps and cars are instanced.
- The furnished flats are built in the background while the visitor looks at the tower.
- Touch devices get no shadows and a lower pixel ratio.
- Rendering pauses while the hero is scrolled out of view.

**Fallbacks.** With reduced motion turned on, there is no assembly or traffic and the camera arrives instead of flying. Without WebGL, a project photo is shown with the headline.

The tower, its flats and the layouts are illustrative. They are not a specific Nexus Prime project, and the page says so.

---

## Content

Most content is YAML, validated by the schemas in [`src/content.config.ts`](src/content.config.ts):

| Folder | Holds |
| --- | --- |
| `src/content/projects/` | One file per project (name, description, gallery, overview facts, highlights). The `order` field sets the order shown. |
| `src/content/neighbourhood/` | The locations section (Bhuj, Mundra) |
| `src/content/lifestyle/` | The interiors slider |
| `src/content/pages/` | Copy for single sections, such as "How we work" |

Project photos live in `src/assets/projects/`. Use WebP, about 1280 px wide. Astro resizes them at build time.

**Adding a project:** copy an existing file in `src/content/projects/`, change the facts and the `order`, add its photos to `src/assets/projects/`, and point `image` and `gallery` at them.

Brand name, contact details, WhatsApp number and menu links are in [`src/data/site.ts`](src/data/site.ts).

---

## Before launch: still to do

- [ ] **Replace the placeholders** in `src/data/site.ts`: street address, city, phone, WhatsApp number, email and map link. They are marked `PLACEHOLDER`.
- [ ] **Test the enquiry form** once the real WhatsApp number is in. The form doesn't post to a server: it opens WhatsApp (`wa.me`) with the enquiry prefilled, so it only reaches the client when the number is right.
- [ ] Replace `public/og.jpg` with a real share image of the site.
- [ ] Replace the two sample projects (`05-sample-villa`, `06-sample-interiors`) with real ones.

---

## Stack

[Astro 6](https://astro.build) (static output) · vanilla CSS with design tokens in `src/styles/tokens.css` · [Three.js](https://threejs.org) · [GSAP](https://gsap.com) · [Lenis](https://lenis.darkroom.engineering) smooth scroll.

Brand colours: Persian blue `#1c39bb` for actions and key text, and the logo's gold `#b8923f` for fine lines and the mark. Fonts: Cormorant Garamond for display and DM Sans for body text.

The section layout and design system started from the **Aurea Astro template** by Dean Hope. Its licence is in [`LICENSE-aurea-template.txt`](LICENSE-aurea-template.txt). The template's own notes are in `docs/`.
