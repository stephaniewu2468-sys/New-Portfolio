# Stephanie Wu — Portfolio

A fresh, modern portfolio built with plain HTML, CSS, and a little JavaScript —
no framework, no build step, nothing to install. Open `index.html` in a browser
and it works. Supports light and dark mode automatically.

## Design
- **Display font:** Newsreader (serif) · **Body/UI:** Libre Franklin (sans)
- **Signature color:** mauve `#9c4a72` on a warm off-white base
- Sticky right-aligned nav with animated underline, reveal-on-scroll, responsive,
  dark mode via `prefers-color-scheme`.

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home — hero, featured work, "how I think" |
| `about.html` | Bio, how I think, education, certifications |
| `work.html` | All 8 projects with a category filter (Digital Design / Marketing & Business / Education) |
| `research.html` | Bridging the Value Gap, presentation slides, conference photos, research snapshots |
| `resume.html` | Education, experience timeline, academic projects, certifications, skills, coursework |

## IMPORTANT: add your images and résumé

All the text is in place. The site references image files it doesn't have yet.
Drop your files into these folders using these **exact names**. Any image that's
missing simply hides itself, so the page never looks broken while you fill in.

### `images/` — portraits
- `portrait-hero.png` — conference portrait for the Home hero
- `portrait-about.jpeg` — portrait for the About page

### `images/projects/` — one thumbnail per project
- `illustrator.jpg` (Adobe Illustrator)
- `teacher-appreciation.jpg`
- `educationedit.jpg`
- `aim-coach-consult.jpg`
- `communication-in-education.jpg`
- `teacher-retention.jpg`
- `progressive-education.jpg`
- `cornerstone-ed.jpg`

### `images/research/` — slides, conference photos, snapshots
Presentation slides:
- `slide-01.png`, `slide-landscape.png`, `slide-question.png`,
  `slide-methodology.png`, `slide-signaling.png`, `slide-diversity.png`,
  `slide-valuegap.png`, `slide-closegap.png`, `slide-backfire.png`,
  `slide-afterthoughts.png`, `slide-future.png`, `slide-references.png`

Conference photos:
- `conference-01.jpg`, `conference-02.jpg`, `conference-03.jpg`

Research snapshots:
- `snapshot-childcare.jpg`, `snapshot-audits.jpg`,
  `snapshot-career-services.jpg`, `snapshot-confident-talkers.jpg`

### `files/` — résumé
- `Stephanie-Wu-Resume.pdf`

> **File names are just text in the HTML.** If your file's extension differs
> (e.g. a `.png` where the HTML says `.jpg`), rename your file to match, or edit
> the `src="..."` in the HTML. Renaming is easiest.

## Editing text
Open any `.html` file and edit the words directly — all content is already in.
Colors and fonts live at the top of `assets/css/style.css` (the `:root` block).

## Publishing for free
Static site — host at no cost on **GitHub Pages**, **Netlify**, or
**Cloudflare Pages**. No domain purchase required.
