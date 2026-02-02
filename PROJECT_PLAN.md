# Blog -- Project Plan

> Hart's personal site. The blog section launches first; the site grows
> to house other work (interactive projects, games, portfolio pieces) over time.

## Vision

A personal blog that feels like exploring a deep cavern -- dark, vibrant,
minimalist, alive. Content emerges from darkness like uncut jewels. The
aesthetic is naturalistic, not synthetic. Color is earned, not sprayed.

Topics: learning process, personal development and psychology, art and
creativity, and whatever else belongs.

## Architecture

**Static site on GitHub Pages.** Posts are written as markdown files in the
repo. A build script converts them to JSON. The React app fetches the static
JSON and renders posts. No backend needed.

**The blog is a section, not the whole site.** The React app is structured so
the blog lives at `/blog` (or similar). The root and other routes will
eventually host interactive projects, a portfolio, and other work.

## Stack

| Layer    | Tech                 | Why                                           |
|----------|----------------------|-----------------------------------------------|
| Frontend | React + TypeScript   | Component-driven, bootcamp-aligned            |
| Content  | Markdown files       | Write in repo, version controlled             |
| Build    | Node script + Vite   | Convert markdown to JSON, bundle React app    |
| Styling  | Vanilla CSS          | Cavern aesthetic, custom properties           |
| Hosting  | GitHub Pages         | Free, simple, automatic deploys               |

## Data Flow

```
posts/*.md (write markdown)
    |
    v
scripts/build-posts.js (parse frontmatter, convert to HTML)
    |
    v
client/public/posts.json (static JSON)
    |
    v
React app (fetch JSON, render posts)
    |
    v
GitHub Pages (static hosting)
```

## Build Steps

### Step 1 -- Project Scaffolding [DONE]
- [x] Initialize repo structure
- [x] Set up TypeScript config
- [x] Get React dev server running

### Step 2 -- Design System & Layout [DONE]
- [x] Establish the visual language (colors, typography, spacing)
- [x] Dark background, jewel-tone accents, organic textures
- [x] Build site shell: nav, content area, footer
- [x] Blog section route (`/blog`)
- [x] Responsive from the start (mobile-first)
- [x] Vanilla CSS with custom properties

### Step 3 -- Content System [DONE]
- [x] Markdown posts in `posts/` directory
- [x] Frontmatter for metadata (title, date, excerpt)
- [x] Build script converts markdown to JSON
- [x] React app fetches static JSON

### Step 4 -- Blog Views [DONE]
- [x] Post list page (title, date, excerpt)
- [x] Single post page (full content, styled)
- [x] Reading experience polish (typography, spacing, scroll)

### Step 5 -- Deployment [TODO]
- [ ] Enable GitHub Pages in repo settings
- [ ] Test automatic deploys on push to main
- [ ] First post live

### Step 6 -- Iterate
- [ ] Additional site sections (portfolio, projects, about)
- [ ] SEO basics (meta tags, sitemap)
- [ ] Performance tuning

## Aesthetic Notes

Reference palette (starting point, not final):
- **Background:** near-black with subtle depth (not flat #000)
- **Text:** warm off-white, not clinical
- **Accents:** deep emerald, amber, sapphire -- jewel tones, used sparingly
- **Texture:** subtle grain or noise to avoid sterility
- **Motion:** minimal, purposeful -- a slow pulse, a gentle fade, nothing flashy
- **Typography:** one clean serif or humanist sans for body, one display face
  for titles. Legibility above all.

The site should feel quiet until you look closely.

## Writing Posts

Create a new markdown file in `posts/`:

```markdown
---
title: My Post Title
date: 2026-02-02
excerpt: A brief summary that appears in the post list.
---

# My Post Title

Post content in markdown...
```

Filename format: `YYYY-MM-DD-slug.md` (e.g., `2026-02-02-hello-world.md`)

Run `npm run build:posts` to regenerate `posts.json`, or `npm run dev` to
rebuild and start the dev server.
