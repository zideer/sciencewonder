# ScienceWonder · 奇妙科学探索馆

> 每一个为什么，都是一次科学探索。
> *Ask Why. Explore How. Discover Wonder.*

A complete, static Chinese-language science discovery site for primary school children (grades 1–6), their parents and their science teachers. Built from scratch with Vite, plain JavaScript, HTML, CSS and hand-written SVG — no UI framework, no chart library, no animation library, no backend.

Every experiment answers eight questions: *what is it, what do I need, how do I do it safely, what will I see, why does it happen, what is the science behind it, where is it used in real life, and how can I change the conditions and explore further.*

---

## 1. Project Name

**ScienceWonder** (奇妙科学探索馆) — repository: `zideer/sciencewonder`

## 2. Project Introduction

ScienceWonder is not a textbook and not a link collection. It is a small science museum on the web:

- **68 hands-on experiments** that can be done at home or in a classroom with cheap, safe materials.
- **8 topic channels** (physics, chemistry, biology, earth & space, engineering, everyday science, inventions, scientific thinking), each with its own landing page, concept map and reading list.
- **8 long-form principle articles** written with two layers: a plain-language version for younger children and an "advanced" box for older ones.
- **10 scientist stories** — real people, real research, and an explicit note whenever a popular legend differs from the historical record.
- **6 interactive simulators** (light, magnetism, levers, density, dispersion, experiment design) that actually compute, not fake buttons.
- **40 quiz questions** in a challenge arena, plus a local "My Lab" page that remembers your favourites, finished experiments, notes and recent visits.

All learning data stays in the browser (`localStorage`). No accounts, no registration, no tracking, no ads, and no personal information is ever requested from a child.

## 3. Live Demo

<https://zideer.github.io/sciencewonder/>

Static multi-page site — every URL can be opened directly, refreshed, and navigated with the browser back/forward buttons.

## 4. Screenshots

All screenshots below were captured from the real site with Playwright, running the **production build served under the real `/sciencewonder/` sub-path**, at 1440×1000 (desktop) and 390×844 (mobile).

### Homepage (desktop)

![ScienceWonder homepage](docs/screenshots/desktop-homepage.png)

### Homepage (mobile)

![ScienceWonder homepage on a 390px phone](docs/screenshots/mobile-homepage-hero.png)

Full-length mobile capture: [`docs/screenshots/mobile-homepage.png`](docs/screenshots/mobile-homepage.png) · full-length desktop capture: [`docs/screenshots/desktop-homepage-full.png`](docs/screenshots/desktop-homepage-full.png)

### Topic page · Physics

![Physics topic page](docs/screenshots/physics-topic.png)

### Experiment detail · Rainbow Milk

![Rainbow milk experiment page](docs/screenshots/experiment-detail.png)

### Experiment detail · Red cabbage indicator (chemistry)

![Red cabbage indicator experiment page](docs/screenshots/chemistry-experiment.png)

### Interactive tool · Light reflection & refraction simulator

![Light simulator](docs/screenshots/light-simulator.png)

### Interactive tool · Density & floating lab

![Density lab](docs/screenshots/density-lab.png)

More captures in [`docs/screenshots/`](docs/screenshots): `experiments-index.png`, `magnet-simulator.png`, `lever-lab.png`, `rainbow-lab.png`, `experiment-designer.png`, `challenges.png`, `scientists.png`, `principles.png`, `my-lab.png`, `about.png`, `mobile-topic.png`, `mobile-experiment.png`, `mobile-tool.png`, `mobile-challenges.png`.

## 5. Features

**Content & learning model**

- 68 experiment articles, each with 20 structured fields: title, playful subtitle, cover, grade band, difficulty, time, safety level, materials, a question to think about *before* the experiment, steps, expected phenomena, an observation log, the science explanation, deeper knowledge, real-life applications, common misconceptions, extensions, thinking questions with answers, and related experiments.
- Explicit observation vs. explanation separation: children are asked to write down what they saw before reading why it happened.
- "Common misconceptions" blocks (e.g. why the milk-colour storm is *not* caused by one single factor).
- Layered explanations and a glossary-in-place: every technical term is explained the first time it appears.
- Safety review for every experiment: adult supervision, goggles, gloves, heat source, glassware, irritating gas, special environment. High-risk categories (open flame, pressure, explosions, strong acids/bases, lasers, dangerous gases) are excluded by policy and replaced with observation or simulation activities.

**Interaction**

- Full-text search across experiments, articles, topics, tools and scientists (`/search/`, plus a search overlay on every page).
- Filtering by topic, grade band and difficulty, synced to the URL query string.
- Favourites, completed-experiment marks, progress ring, experiment notebook, recently viewed list — all persisted locally and shared across pages via a single `localStorage` key.
- Quiz arena with 40 questions, instant feedback and per-topic scoring.
- Related-content recommendations on every detail page.

**Engineering**

- 111 static HTML pages generated by Node scripts from structured data modules — no runtime framework, no hydration.
- Multi-page Vite build with a recursive HTML entry collector; deep links never 404 on GitHub Pages (real directories with `index.html`, plus a `404.html`).
- Six simulators written as small ES modules that manipulate SVG/Canvas directly.
- Scripted QA: local image generation + self-check, link/asset checker, Playwright screenshot & interaction suite (overflow, broken images, console errors, 404s, 9 interaction flows).

## 6. Science Topics

| # | Channel | URL | Experiments |
|---|---------|-----|-------------|
| 01 | 物理奇妙世界 · Physics | `/topics/physics/` | 18 |
| 02 | 化学魔法实验室 · Chemistry | `/topics/chemistry/` | 9 |
| 03 | 生命与自然科学 · Life science | `/topics/biology/` | 9 |
| 04 | 地球与宇宙探索 · Earth & space | `/topics/earth-space/` | 8 |
| 05 | 工程与机械创造 · Engineering | `/topics/engineering/` | 8 |
| 06 | 生活中的科学 · Everyday science | `/topics/everyday-science/` | 7 |
| 07 | 创意科学与发明 · Inventions | `/topics/inventions/` | 6 |
| 08 | 科学思维训练营 · Scientific thinking | `/topics/science-thinking/` | 3 |

Each channel page contains: an introduction written for children, a "what you will be able to do" checklist, a concept map, the experiment list and the related principle articles.

## 7. Interactive Simulators

| Tool | URL | What it computes |
|------|-----|------------------|
| Light reflection & refraction | `/tools/light-simulator/` | Snell's law, total internal reflection, normal line, incidence/reflection/refraction angles |
| Bar magnet field explorer | `/tools/magnet-simulator/` | Dipole field-line shape (r = L·sin²θ), pole labels, draggable/rotatable magnet |
| Lever balance lab | `/tools/lever-lab/` | Torque = force × arm, balance/asymmetry banner |
| Density & floating lab | `/tools/density-lab/` | ρ = m ÷ V, buoyancy F = ρ_fluid · g · V_displaced, float / suspend / sink |
| Rainbow & dispersion lab | `/tools/rainbow-lab/` | Wavelength-dependent refraction, prism deviation, rainbow angle |
| Experiment designer | `/tools/experiment-designer/` | Guides a child through question → hypothesis → variable → control → observation → conclusion and prints a report |

Every simulator page states its **simplification assumptions** (no air resistance, uniform cube, rod weight ignored, and so on) and stresses that it is a teaching model, not an engineering-grade simulation.

## 8. Technology Stack

- **Vite 6** — multi-page build, `base: '/sciencewonder/'` for GitHub Pages, `/` for local dev.
- **Vanilla JavaScript (ES modules)** — no React/Vue/Angular, no UI kit, no state manager.
- **HTML5 + CSS3** — design tokens in CSS custom properties, `clamp()` fluid type, CSS grid, `prefers-reduced-motion` support.
- **Inline SVG / Canvas** — all six simulators and every illustration.
- **`localStorage`** — progress, favourites, notes, quiz results, recent views.
- **Node scripts** — content → HTML generation, image generation, link checking, Playwright QA.
- **Playwright (dev only)** — real screenshots and interaction tests.
- **GitHub Actions** — build + deploy to GitHub Pages.

No runtime dependency is shipped to the browser.

## 9. Project Structure

```
.
├── index.html                  # generated home page
├── 404.html                    # generated not-found page
├── experiments/                # 68 generated experiment pages + list page
├── topics/                     # 8 generated topic pages
├── principles/                 # 8 generated principle articles + list page
├── tools/                      # 6 generated simulator pages + list page
├── scientists/                 # list page + 10 generated scientist pages
├── challenges/ my-lab/ about/ for-parents/ search/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/images/          # 121 locally generated SVG illustrations
│       ├── brand/ hero/ topics/ experiments/ tools/
│       └── scientists/ illustrations/ characters/
├── scripts/
│   ├── generate-pages.mjs      # content → HTML
│   ├── generate-images.mjs     # programmatic SVG illustration generator
│   ├── check-links.mjs         # internal link & local asset checker
│   ├── screenshots.mjs         # Playwright screenshots + QA suite
│   └── lib/                    # page builders + art primitives
├── src/
│   ├── data/                   # topics, experiments, principles, scientists, challenges, daily
│   ├── styles/                 # base, layout, components, detail, tools, responsive
│   ├── lib/                    # store.js (localStorage), util.js
│   ├── pages/                  # per-page behaviour scripts
│   ├── tools/                  # the six simulators
│   └── main.js                 # navigation, search overlay, favourites, progress
└── .github/workflows/deploy.yml
```

Content lives in `src/data/*.js`; the HTML is regenerated from it, so adding an experiment means adding one data object and re-running `npm run gen`.

## 10. Local Development

```bash
npm install
npm run dev        # generates images + pages, then starts Vite on http://localhost:5173/
```

`npm run gen` regenerates HTML from data only; `npm run gen:images` regenerates the SVG illustration set.

> Note: `npm run dev -- --port 5174` forwards the extra argument to Vite in a way that can be read as a root directory. Pass the port through the script instead (`npm run dev`), or run `npx vite --port 5174` after generating pages.

## 11. Build

```bash
npm run build      # images + pages + vite build  → dist/
npm run check      # verify every internal link and local asset in dist/
npm run preview    # serve dist/ at /sciencewonder/ (same base as production)
```

Latest local build: 111 HTML pages, one CSS file (~77 kB, ~15 kB gzip), ~20 JS chunks, 121 local SVG images (≈321 kB total).

## 12. GitHub Pages Deployment

1. Push to `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` runs `npm ci` → `npm run build` → `npm run check`, uploads `dist/` with `actions/upload-pages-artifact`, and publishes with `actions/deploy-pages`.
4. Required permissions are already declared in the workflow: `contents: read`, `pages: write`, `id-token: write`.

The site is served from `https://zideer.github.io/sciencewonder/`, and every page is a real directory with an `index.html`, so direct visits, refreshes and browser history work without a server-side rewrite.

## 13. Image Assets

- **All 122 images are local files** — there is not a single remote image URL in the project.
- Because this environment had **no image-generation credits available**, no AI-rendered bitmaps were produced. Instead every illustration is **programmatically generated SVG** (`scripts/generate-images.mjs` + `scripts/lib/art.mjs`): 1 brand logo, 1 hero laboratory scene, 8 topic covers + 8 topic icons, 68 experiment covers, 6 tool illustrations, 10 scientist portraits, 13 principle illustrations and 6 character illustrations.
- Each experiment cover uses its own motif, palette and a deterministic hash for small rotations/offsets, so the set does not look copy-pasted.
- Every `<img>` has a descriptive `alt`, explicit `width`/`height` or aspect ratio, and `loading="lazy"` below the fold.
- What is **missing** compared with the original brief is the "high-quality 3D cartoon render" look: the shipped artwork is flat vector illustration. If AI image generation becomes available, drop PNG/WebP files into `public/assets/images/` and update the paths in `src/data/*.js`.

## 14. Safety and Educational Philosophy

- Every experiment carries a safety card: adult supervision, goggles, gloves, heat source, glassware, possible irritating gas, special environment.
- Experiments involving open flame, combustion, pressure, explosions, strong acids/bases, dangerous chemicals, mains electricity, lasers or toxic gases are **not** included as hands-on activities.
- Low-risk reactions still carry warnings — for example the baking-soda-and-vinegar experiment explicitly tells children **never to close the container**, because the gas needs a way out.
- Hot water, scissors, glassware, plant material and cleaning products each trigger an age- and task-appropriate caution.
- Science is presented honestly: observations are separated from explanations, correlation is not presented as causation, formulas are checked, examples use plausible numbers, and popular legends are labelled as legends.
- Simulators declare their assumptions; experiments explain that results vary with conditions.

## 15. Future Roadmap

- Replace programmatic SVG covers with hand-painted or AI-rendered 3D cartoon artwork.
- Printable experiment worksheets and classroom packs for teachers.
- Classroom mode: a teacher can project a step-by-step experiment view.
- Optional audio narration for younger readers (opt-in, never autoplay).
- Seasonal collections (spring planting, summer water play, winter ice).
- Accessibility pass with real screen-reader users, and a high-contrast theme.
- More languages, starting with English, for bilingual classrooms.

## 16. License

Code: **MIT**. Text and illustrations: **CC BY-NC-SA 4.0** — free to use in classrooms and at home with attribution, not for commercial resale. Third-party trademarks and scientist names are used descriptively only.

---

If something on this site is scientifically wrong, please open an issue. For a children's science site, accuracy matters more than polish.