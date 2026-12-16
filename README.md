<p align="center">
  <img src="public/icon_300x300.png" alt="Protoblade logo" width="120" />
</p>

<h1 align="center">Protoblade</h1>

<p align="center">
  <strong>Open source turbomachinery design platform.</strong><br />
  Go from conceptual machine design to 3D geometry, faster.
</p>

<p align="center">
  <a href="https://protoblade.tesseractsoftware.co.uk">Website</a> ·
  <a href="https://buttondown.com/protoblade">Get updates</a> ·
  <a href="https://discord.gg/QEgWEDrM5">Discord</a> ·
  <a href="https://github.com/tesseractsoftware/protoblade_cad">protoblade_cad</a>
</p>

---

Protoblade keeps your design inputs in one place and drives meanline tools for you. Design your machine, submit it and retrieve 1D metrics, geometric plots and 3D CFD ready CAD, with no setup or programming knowledge required.

> **Built on turbigen.** Protoblade is built on turbigen, developed by James Brind at the University of Cambridge's Whittle Laboratory, and was created by a former Whittle Laboratory researcher.

This repository contains the **Protoblade web frontend**: the user interface used to design a turbomachine, submit it for calculation and view the results.

- [How it works](#how-it-works)
- [What is Protoblade?](#what-is-protoblade)
- [Who is Protoblade for?](#who-is-protoblade-for)
- [Supported meanline tools](#supported-meanline-tools)
- [CAD generation](#cad-generation)
- [Can I run Protoblade locally?](#can-i-run-protoblade-locally)
- [Contributing](#contributing)
- [Who built Protoblade](#who-built-protoblade)
- [Get updates](#get-updates)
- [Development](#development)

## How it works

1. **Design.** Design a turbomachine in Protoblade's web user interface. It requires no programming knowledge and can run on any machine with a web browser.
2. **Submit.** Once you're happy with a design, submit it to the Protoblade servers, where the meanline calculation is run. If the selected tool supports it, a full 3D CFD solution can be run too.
3. **Results and CAD.** Results are relayed in graphical form, including velocity triangles, endwall geometry, blade geometry and fluid properties for each row. CAD geometries for further CFD and FEA analysis can be downloaded.

## What is Protoblade?

Protoblade is an open source platform that brings together existing turbomachinery design tools.
It is intended for use when creating multiple prototypes (hence **Proto**) of turbomachinery blades (hence **Blade**).

As a plethora of high-quality open source meanline tools exist, Protoblade does not aim to replace any existing tools. Instead, it aims to augment them by reducing practical barriers to use and increasing their utility. This is achieved through a web app with a single user interface that can drive multiple meanline design tools.

## Who is Protoblade for?

Protoblade is for all turbomachinery designers! But specifically, it is aimed at engineers looking to start a turbomachinery design from scratch.

Existing open source tools require some degree of setup or language-specific knowledge. Protoblade's web UI requires no programming knowledge and can run on any machine with a web browser.

Protoblade aims to be a springboard into more advanced design tools and simulation. All designs can be exported to CAD, and configurations for meanline tools can be exported, so work started in Protoblade can be carried on in other tools.

## Supported meanline tools

Protoblade is currently compatible with turbigen. It is an open source, solver-agnostic turbomachinery design and automated computational fluid dynamics (CFD) framework, created by James Brind at the University of Cambridge's Whittle Laboratory.

There are plans to expand Protoblade to other meanline tools. If you have one that you wish to include, please [get in touch](mailto:support@tesseractsoftware.co.uk).

## CAD generation

Protoblade also features a CAD generation tool: [protoblade_cad](https://github.com/tesseractsoftware/protoblade_cad). This tool can automatically create CFD ready CAD models from a blade definition.
It is built into the Protoblade web platform but can also be used offline.

## Can I run Protoblade locally?

That will be possible once the tool has launched; currently the process for launching is reserved for collaborators only.

## Contributing

Yes! You can find the CAD repository at [tesseractsoftware/protoblade_cad](https://github.com/tesseractsoftware/protoblade_cad), and you can join our [Discord server](https://discord.gg/QEgWEDrM5).

Issues and pull requests on this repository are also welcome. Please make sure `npm run lint` and `npm run build` pass before opening a pull request, as CI runs both.

## Who built Protoblade

**John Otter**, creator: Director and Principal Engineer at [Tesseract Software](https://www.tesseractsoftware.co.uk). John is an aerodynamicist turned software engineer, who has worked in turbomachinery in both academia and industry. You can find his publications on [Google Scholar](https://scholar.google.com/citations?user=lCyCpVYAAAAJ).

**Azaan Jajja**, frontend and user interface: Azaan Jajja (a Computer Science student at Royal Holloway, University of London) developed the frontend and user interface.

## Get updates

You can subscribe at [buttondown.com/protoblade](https://buttondown.com/protoblade) to get updates on new features and releases.

---

## Development

The frontend is a [React](https://react.dev) + [Vite](https://vite.dev) app. It talks to the Protoblade backend API, which runs the meanline calculations.

### Requirements

- Node.js 20 or later
- A running Protoblade backend (default `http://localhost:8000`) for the Design and Jobs pages. The backend isn't public yet; access is currently for collaborators only. The landing page runs without it.

### Quick start

```bash
npm install
```

```bash
cp .env.example .env
```

```bash
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to point at your backend if it isn't on `http://localhost:8000`.

### Scripts

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm run dev`     | Start the development server                                         |
| `npm run build`   | Production build to `dist/`, with the landing page pre-rendered      |
| `npm run preview` | Serve the production build locally                                   |
| `npm run lint`    | Run ESLint                                                           |

The production build pre-renders the landing page into `dist/index.html` (see `src/entry-server.jsx` and `scripts/prerender.mjs`), so its content is visible to search engines without JavaScript. The app then hydrates in the browser as normal.

### Run with Docker

Build the image:

```bash
docker build -t protoblade-frontend --build-arg VITE_API_BASE_URL=http://localhost:8000 .
```

Run the container:

```bash
docker run --rm -p 8080:80 protoblade-frontend
```

Then open [http://localhost:8080](http://localhost:8080).

`scripts/build_docker_image.sh` builds a tagged image and saves it as a tarball for deployment.

### Deploy to Cloudflare Pages

The public site is hosted on [Cloudflare Pages](https://developers.cloudflare.com/pages/) as static files from `dist/`. The project settings are in `wrangler.jsonc`, response headers are in `public/_headers`, and `public/404.html` is the not-found page.

Cloudflare builds and deploys automatically from GitHub:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`

To deploy by hand from your own machine:

```bash
npx wrangler login
```

```bash
npm run deploy
```

To preview the production build locally, as Cloudflare serves it:

```bash
npm run build && npx wrangler pages dev
```

Only the landing page is served for now, and other paths show the 404 page. When the Design and Jobs pages go live, delete `public/404.html` (Pages then serves the app for every path) and set `VITE_API_BASE_URL` as a build variable in Cloudflare.

### How designs are stored

The frontend uses the backend's design endpoints:

- `POST /designs` creates a design.
- `GET /designs/{design_id}?key=...` reloads a saved design.

The current design's `designId`, `editKey`, `viewKey` and `expiresAt` are kept in the browser's `localStorage` under `turbo.currentDesign`, so no account is needed. Local state is cleared when the backend returns `410 Gone` (the design has expired).

### Project structure

```
src/
  App.jsx             Routes
  LandingPage.jsx     Home page
  Design.jsx          Design input workflow
  Jobs.jsx            Submitted jobs list
  JobDetails.jsx      Results for a single job
  components/         Shared UI components
    landing/          Landing page sections (How it works, Built on turbigen, team)
  api/                Backend API clients
  storage/            localStorage helpers
  data/               Templates, labels and static data
  styles/             CSS
  entry-server.jsx    Build-time pre-render entry
public/               Static assets, robots.txt, sitemap.xml
scripts/              Build and deployment scripts
```
