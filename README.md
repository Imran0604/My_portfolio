# Rasheduzzaman Imran — Portfolio

Portfolio of **Md. Rasheduzzaman Imran**, Robotics & Software Engineer.

**Live:** [ri11.netlify.app](https://ri11.netlify.app)

Built with **Next.js 16** (App Router, static export), **React 19**, **TypeScript**, **Tailwind CSS 4** and
**React Three Fiber** for the 3D hero: a line-follower robot, modelled in code after the NRC 2026 winner,
driving a 3D track.

## Pages

| Route | What it shows |
|---|---|
| `/` | Hero with 3D scene, proof bar, featured work, experience, publication & awards |
| `/projects/` | Every project, filterable (`?filter=robotics` / `software` / `ai`) |
| `/projects/[id]/` | Case study: problem, role, how it works, results, gallery |
| `/about/` | Story, photo gallery, skills, education |
| `/contact/` | Email, résumés, links |

## Structure

```
src/
  app/                 Pages (App Router) and globals.css (design tokens at the top)
  components/
    three/             3D hero scene (React Three Fiber, loads only in the browser)
    projects.tsx       Project cards, filterable grid, case-study gallery
    sections.tsx       Shared page sections (experience, awards, skills, contact)
    motion.tsx         Scroll reveal, tilt, title flip (all respect reduced motion)
  content/
    projects.ts        ALL project content: edit this to add or change projects
    site.ts            Profile, experience, awards, skills, education, gallery photos
public/
  img/                 WebP images        cv/   Résumé PDFs
  bmh/                 Dumbwaiter 3D model page, AgroBot video
  _redirects           Old URLs → new pages (Netlify)
netlify.toml           Netlify build settings
```

## Add or edit a project

1. Put a WebP image in `public/img/` (about 1600px wide or smaller).
2. In `src/content/projects.ts`, copy an existing entry and edit it.
   - `featured: 1..6` also shows it on the homepage, in that order.
   - `caseStudy: false` links the card straight to its first link (no case-study page).
3. Push to GitHub. Netlify builds and publishes automatically.

## Update the résumés

Edit the CV in Overleaf, then save the PDFs as `public/cv/Rasheduzzaman_Imran_CV_Software_AI.pdf` and
`public/cv/Rasheduzzaman_Imran_CV_Robotics.pdf`.

## Run locally

```
npm install
npm run dev        # http://localhost:3000, live reload
npm run build      # static site in out/
```

---
© 2026 Md. Rasheduzzaman Imran
