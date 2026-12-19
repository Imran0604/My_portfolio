# Rasheduzzaman Imran — Portfolio

Personal portfolio of **Md. Rasheduzzaman Imran**, Robotics & Software Engineer.

**Live:** [ri11.netlify.app](https://ri11.netlify.app)

Plain HTML, CSS and JavaScript. No framework, no build step, no runtime dependencies beyond Google Fonts.

## Structure

```
index.html              Homepage: hero, featured work, experience, awards, skills, about, contact
projects.html           All projects, filterable (?filter=robotics | software | ai)
project-details.html    Case-study template (?id=<project id>)
404.html                Not-found page (served automatically by Netlify)
assets/
  css/main.css          The only stylesheet: design tokens at the top
  js/data.js            ALL project content: edit this to add or change projects
  js/main.js            Rendering, filters, navigation, lightbox
  img/                  WebP images (resized and compressed)
  cv/                   Résumé PDFs linked from the site
  og-image.png          Link-preview image (LinkedIn, WhatsApp, etc.)
resume/                 CV PDFs: CV_for_Software.pdf, CV_for_Robotics.pdf (LaTeX source lives in Overleaf)
bmh/                    Dumbwaiter 3D model page and AgroBot demo video
education.html, work.html, learning.html, hobby.html,
software-projects.html, robotics-projects.html
                        Redirects from old URLs, so existing links keep working
```

## Add or edit a project

1. Put a WebP image in `assets/img/` (about 1600px wide or smaller).
2. Open `assets/js/data.js`, copy an existing project object and edit it.
   - `featured: 1..6` also shows it on the homepage, in that order.
   - `caseStudy: false` makes the card link straight to its first link instead of a case study.
3. Commit and push. Netlify redeploys automatically.

## Update the résumés

1. Edit the CV in Overleaf (pdfLaTeX), recompile and download the PDF into `resume/`.
2. Copy each PDF into `assets/cv/` under the name the site's Résumé button links to:
   - `assets/cv/Rasheduzzaman_Imran_CV_Software_AI.pdf`
   - `assets/cv/Rasheduzzaman_Imran_CV_Robotics.pdf`

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

---
© 2026 Md. Rasheduzzaman Imran
