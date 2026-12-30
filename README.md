# LaCoya Hall | Professional Portfolio

Static website with four case studies and four interactive demonstrations. All demonstration people, places and data are fictional, and generated images are labeled as illustrative reenactments. The demonstrations show design decisions; they are not clinical training or competency certification.

No server, build step, paid service or API key is needed. All paths are relative. Keep `assets/` and `.nojekyll` in place.

## Updating

| To change | Edit |
|---|---|
| Home page text, experience, technology table | `index.html` |
| A case study | `escape.html`, `evaluation.html`, `model-lab.html`, `clinic.html` |
| Demonstration content | the matching `*-data.js`, and keep its `*-data.json` copy identical |
| Demonstration behavior | `escape.js`, `evaluation.js`, `model-lab.js`, `clinic.js`, `common.js` |
| Appearance | `style.css` |

Some demonstration text is inside the `.js` files. In the escape data, the correct letters for a zone must spell its `word`.

Preview locally with `python3 -m http.server` in this folder, then open http://localhost:8000. After an edit, run through the affected demonstration before committing to `main`.

## Rolling back

Every change is a commit. To undo the latest one: `git revert HEAD && git push`, then check the live site after the Pages deployment finishes.

## Publishing

The site is served by GitHub Pages from branch `main`, folder `/ (root)`, with Enforce HTTPS on, at https://lacoyarhall-ctrl.github.io/portfolio/. A push to `main` publishes within a few minutes. Everything committed here is public, including history, so do not add private records, student information or employer materials. If the site address changes, update the canonical, `og:url` and `og:image` tags.
