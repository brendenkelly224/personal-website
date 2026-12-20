# brendenkelly.com

Personal website: résumé, experience and projects. Plain HTML/CSS/JS — no build step, no dependencies.

| File | What it's for |
|---|---|
| `content.js` | **All the words on the site.** Edit this to update anything. |
| `index.html` | Page skeleton, page title and link-preview text |
| `styles.css` | Look and feel (colours are at the top) |
| `castle.js` | The castle illustration on the home page, and where each door sits |
| `main.js` | Turns `content.js` into the page; castle doors, rooms, project pop-ups, dark mode |

## How the site is organised

The home page is a castle. Each door opens a "room" (About, Experience, Skills, Projects, Credentials, Contact), and each room has its own link, e.g. `brendenkelly.com/#experience`. The nav bar at the top goes straight to any room, and `brendenkelly.com/#resume` shows everything on one page — handy to paste into applications. Day/night switches automatically with sunrise and sunset in San Francisco: a pastel daytime castle during the day, a misty night castle after dark. To preview one or the other, add `?theme=light` or `?theme=dark` to the address (e.g. `http://localhost:5173/?theme=dark`).

To rename a room or its castle name ("The Great Hall"), edit `rooms` in `content.js`.
| `assets/` | Favicon, and where your résumé PDF and project screenshots go |
| `CNAME` | Tells GitHub Pages the site lives at brendenkelly.com |

## Preview locally

```bash
npx http-server "C:\Users\brend\personal-website" -p 5173 -c-1 -a 127.0.0.1
```

Then open http://localhost:5173. Always point the server at this folder (as above): if you run it without the folder path, it serves whatever folder your terminal is in. `-a 127.0.0.1` keeps it visible only on your own computer. Stop it with Ctrl+C.

Or skip the server entirely and double-click `index.html`.

## Add a project

1. Open `content.js` and find `projects: [`.
2. Copy one of the existing `{ ... }` blocks and paste it at the top of the list (newest first).
3. Change `slug` (short, lowercase, hyphens: it becomes `brendenkelly.com/#projects/your-slug`), the title, tagline, tags and sections.
4. Optional: drop a screenshot in `assets/projects/` and set `image: "assets/projects/your-shot.png"` (16:9 looks best). Without one, the card uses an illustration (`cover: "chart"`, `"units"` or `"default"`).
5. Optional: add `links: [{ label: "Live demo", url: "https://..." }, { label: "Code", url: "https://github.com/..." }]`.

## Other common edits

- **Résumé download button:** put a PDF in `assets/` and set `resumeUrl` in `content.js`. (Consider a version without your street address and phone number, since the site is public.)
- **Status pill** ("Open to new opportunities"): change or set `availability: null`.
- **Colours:** set `palette` in `content.js` to `"sorbet"` (rose), `"garden"` (sage, more corporate) or `"apricot"`. Preview any of them with `?palette=garden` on the URL.

## Publish on brendenkelly.com (GitHub Pages, free)

1. Create a GitHub repository (e.g. `brendenkelly.com`) and upload these files to it.
2. In the repo: **Settings → Pages → Source: Deploy from a branch → `main` / root**. The `CNAME` file sets the custom domain.
3. At your domain registrar, add DNS records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `<your-github-username>.github.io`
4. Back in **Settings → Pages**, tick **Enforce HTTPS** once the certificate is issued (can take up to an hour).

Netlify, Vercel or Cloudflare Pages work too: drag the folder in (or connect the repo), then add brendenkelly.com under the project's domain settings and follow their DNS instructions. Delete `CNAME` if you don't use GitHub Pages.

## Growing it into a fuller professional site

The content and design are already separated, so you can:
- add pages (e.g. `writing.html`) that load the same `styles.css`;
- switch to a professional email (`hello@brendenkelly.com` via your registrar or Google Workspace) and update `email`;
- add a 1200×630 `assets/og.png` and an `og:image` tag in `index.html` for richer link previews;
- later, move the projects into Markdown files with a static site generator (Astro, Eleventy) — the structure of `content.js` maps directly onto that.
