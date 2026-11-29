<div align="center">

<img src="public/logo.png" alt="Speechless logo" width="96" height="96" />

# Speechless — Personal Portfolio

**Bosuakpe Michael Edem** · Robotics Engineering and AI student, University of Mines and Technology (UMaT), Ghana

A fast, responsive, content-driven portfolio built with React and Vite.

[**View the live site**](https://speechless-ed.github.io/speechless-portfolio/)

</div>

<p align="center">
  <img src="docs/screenshot-desktop.png" alt="Desktop view of the portfolio home page" width="760" />
</p>

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Build roadmap](#build-roadmap)
- [Getting started](#getting-started)
- [Managing content](#managing-content)
- [The content editor](#the-content-editor)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [Design and engineering notes](#design-and-engineering-notes)
- [Future work](#future-work)
- [Contact](#contact)

## Overview

This is the personal website of Bosuakpe Michael Edem, who builds under the name **Speechless**. It presents his background, projects, skills, and learning journey in one place.

The site is intentionally honest. Every project shows its real status, empty fields are hidden rather than filled with placeholders, and nothing about employment, awards, customers, or skill levels is invented.

It is also built to be maintained without touching code: all text lives in a single JSON file, and an in-browser editor can produce an updated copy of it.

## Features

- **Single-page layout** with Home, About, Projects, Skills, Journey, and Contact sections.
- **Responsive design** with a top navigation bar on desktop and a menu on mobile, tested down to small phone widths.
- **Project cards** with a status badge (`Live`, `In Progress`, `Completed`, `Exploring`, `Planned`, `Concept`), feature list, technology tags, optional progress bar, and demo and repository buttons that only appear when a link exists.
- **Single source of content** in `src/content/content.json`, validated and normalised on load.
- **Safe links**: only `http(s)` URLs and well-formed email addresses are ever rendered as links.
- **Content editor** at `/#/admin` with live preview, validation, import, and export.
- **Accessible by default**: semantic landmarks, a skip link, keyboard-operable navigation, `aria-current` on the active section, a labelled progress bar (`role="progressbar"`), and reduced-motion support.
- **No tracking**: no backend, database, analytics, cookies, or third-party scripts.
- **Automated deployment** to GitHub Pages with GitHub Actions on every push to `main`.

<p align="center">
  <img src="docs/screenshot-projects.png" alt="Projects section showing project cards with status badges" width="760" />
</p>

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19 |
| Build tool | Vite |
| Language | JavaScript (ES modules) |
| Styling | Plain CSS with design tokens (custom properties) |
| Icons | [Lucide](https://lucide.dev) |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |

## Build roadmap

The site was built and released in stages, so each milestone could be deployed and checked before the next one started.

| Stage | What it added | Status |
| --- | --- | --- |
| 1 | Foundation: navigation, hero, footer, GitHub Pages deployment | Complete |
| 2 | About and Projects sections, project status system | Complete |
| 3 | Skills, Journey, and Contact sections | Complete |
| 4 | Content editor at `/#/admin` | In progress |

Update this table as new stages ship.

## Getting started

You do not need to run anything locally to publish: GitHub builds and deploys the site for you (see [Deployment](#deployment)). To preview or develop on your own machine:

**Prerequisites:** Node.js 20.19 or newer (the deployment workflow uses Node 22) and npm.

```bash
npm install
npm run dev       # development server, usually http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead (for example `npm.cmd install`).

## Managing content

All site text lives in **`src/content/content.json`**. The file has these top-level groups:

| Key | Controls |
| --- | --- |
| `site` | Brand name, full name, page title and description, badge tagline, motto |
| `hero` | Eyebrow, greeting, headline, introduction, button labels |
| `about` | Paragraphs and the "what drives my work" values |
| `projects` | Project cards |
| `skills` | Skill categories and items |
| `journey` | Learning-journey steps |
| `contact` | Invitation text, email, LinkedIn, GitHub |
| `footer` | Closing statement |

Blank values are hidden on the site instead of being shown as fake details.

### Adding or updating a project

Add or edit an object in the `projects` array:

```json
{
  "id": "project-my-idea",
  "name": "My Idea",
  "status": "Planned",
  "progress": 40,
  "description": "One or two honest sentences.",
  "features": ["Something it does"],
  "tech": ["React"],
  "repoUrl": "",
  "demoUrl": ""
}
```

| Field | Notes |
| --- | --- |
| `id` | Unique, lowercase identifier, for example `project-my-idea`. |
| `name` | Project title. |
| `status` | One of `In Progress`, `Completed`, `Exploring`, `Planned`, `Concept`, `Live`. Use `Live` only once a working demo exists. |
| `progress` | Optional whole number from 0 to 100 that shows a progress bar. Use `null` to hide it, and only enter a number you can stand behind. |
| `description` | A short, factual summary. |
| `features` | List of short feature descriptions. |
| `tech` | List of technologies used. |
| `repoUrl`, `demoUrl` | Full `https://` links. Leave empty and the matching button is hidden. |

### Contact, skills, and journey

- **Contact:** fill in `contact.email`, `contact.linkedin`, and `contact.github`. Anything blank is hidden, and malformed values are ignored. The email address is displayed publicly, so only add one you are happy to publish. The same links appear in the footer.
- **Skills:** a list of categories, each with a list of items. No ratings or percentages are displayed.
- **Journey:** a list of steps. Add a `period` (for example `"2024 to present"`) only if it is accurate, otherwise leave it blank.

You can edit the file directly (GitHub lets you do this in the browser: open the file and click the pencil icon) or use the [content editor](#the-content-editor). Either way, committing the change redeploys the site.

## The content editor

<p align="center">
  <img src="docs/screenshot-editor.png" alt="The content editor with tabs for each section" width="760" />
</p>

Open your site and add `#/admin` to the address, for example `https://<username>.github.io/<repository>/#/admin`, or `http://localhost:5173/#/admin` while developing.

1. Edit any section with the forms: hero and identity, about, projects (including the progress bar), skills, journey, contact, and footer. Changes are saved as a **draft in your browser only**.
2. Click **Preview site** to see the draft. A banner confirms you are previewing and lets you discard it.
3. Open the **Publish** tab for a checklist of problems and missing details.
4. Click **Download content.json**, replace `src/content/content.json` in the project with the downloaded file, then commit and push. GitHub Pages redeploys automatically.

Good to know:

- The editor only changes the copy stored in the *current browser*. Visitors cannot alter the live site, so there is no login: there is nothing to protect.
- Links and addresses are validated, so a bad value cannot produce a broken or unsafe link.
- Drafts live in `localStorage`. After publishing, use **Discard draft** if the editor still shows old content, and download `content.json` before clearing browser data or switching devices.
- **Import content.json** (Publish tab) loads a previously downloaded file back into the editor.

<p align="center">
  <img src="docs/screenshot-mobile.png" alt="Mobile view of the portfolio home page" width="280" />
</p>

## Deployment

The site deploys to GitHub Pages through `.github/workflows/deploy.yml`.

**One-time setup**

1. Create a **public** GitHub repository (for example `speechless-portfolio`) and push this project to it, keeping the folder structure and including the `.github/workflows` folder.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Open the **Actions** tab. The *Deploy to GitHub Pages* workflow runs on every push to `main`. If it ran before step 2, open it and choose **Re-run all jobs**.
4. When the run shows a green tick, the site is live at `https://<username>.github.io/<repository>/`.

**After setup**, every push to `main` redeploys the site automatically. No secrets or environment variables are required, and the workflow supplies the full site address that link previews need.

**How it works with a sub-path:** GitHub Pages serves project sites from `/<repository>/`, so Vite is configured with a relative `base`, static assets are resolved through a small `asset()` helper, and the share-image URL (`og:image`) is made absolute at build time from the `SITE_URL` value the workflow sets.

## Project structure

```
.github/workflows/   deploy.yml: builds and publishes to GitHub Pages
docs/                README screenshots
public/              logo, favicon, share image
src/
  admin/             content editor at /#/admin (forms, validation)
  components/        Navbar, Hero, About, Projects, ProjectCard, Skills,
                     Journey, Contact, Footer, DraftBanner, and shared pieces
  content/           content.json, content store, React context, section list
  hooks/             active-section tracking, hash routing
  styles/            tokens.css (design tokens), base.css, site.css, admin.css
  utils/             link safety, content normalising, asset paths
index.html           page shell and social-sharing metadata
vite.config.js       Vite configuration (relative base, share-image URL plugin)
```

## Design and engineering notes

- **Brand:** near-black background with a single lime accent (`#B6EA0C`) taken from the Speechless "MB" badge. The full name is the primary professional identity, and "Speechless" is the brand and nickname.
- **Content first:** components render whatever is in `content.json` and hide anything that is empty or invalid, so the site never shows broken buttons or placeholder text.
- **Normalisation layer:** `src/utils/normalize.js` shapes incoming content (including drafts and imports) and clamps values such as project progress, so malformed data cannot break the page.
- **Swappable data layer:** all content reads go through `src/content/contentStore.js`, which keeps the rest of the app independent of where the content comes from.
- **Staged sections:** the list of sections lives in `src/content/sections.js`, and the navigation and call-to-action buttons only link to sections that exist.
- **Minimal dependencies:** React, React DOM, and Lucide at runtime; Vite and its React plugin for development.

## Future work

- **Live editing with Supabase:** replace the functions in `contentStore.js` with calls to a Supabase table (with login and row-level security so only the owner can write), so edits go live without a commit.
- Continue adding projects and updating statuses as they progress.

## Contact

- Email: [bosuakpe.michael@gmail.com](mailto:bosuakpe.michael@gmail.com)
- LinkedIn: [Michael Bosuakpe](https://www.linkedin.com/in/michael-bosuakpe-117808369/)
- GitHub: [@speechless-ed](https://github.com/speechless-ed)
- Portfolio: [speechless-ed.github.io/speechless-portfolio](https://speechless-ed.github.io/speechless-portfolio/)
