# Binghong Chen’s Personal Website

A static research portfolio, with a homepage and six project pages. This redesign
adapts the layout, colors, and typography of
[Yonghan Jiao’s portfolio](https://github.com/bachmanin0vsky/bachmanin0vsky.github.io)
to Binghong’s existing research, education, and experience.

## Preview locally

From this directory, run:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. No package installation or build step is needed.

## Edit the site

- `index.html`: introduction, research publications, education, experience, personal projects, and CV links.
- `projects/*.html`: full publication titles, authors, abstracts, links, and videos.
- `stylesheet.css`: shared styles and responsive layouts.
- `assets/hero.js`: starts the teaser entrance after the background photo loads.
- `assets/research.js`: plays muted project previews when they enter the viewport.
- `project/`: the original six demonstration videos.
- `assets/`: video preview frames and self-hosted Roboto fonts, with their license.
- `images/` and `data/`: original photos, logos, and CV.

The homepage follows the original site's publication list: video previews on the
left, with full titles, authors, venues, and resource links on the right. Personal
projects have their own section after experience. Abstracts expand in place using
native disclosure controls, and each entry also links to its detailed project page.
Previews start only when visible and pause when scrolled away. Reduced-motion and
data-saving preferences disable automatic playback. Native video controls and
abstracts remain usable without JavaScript.

The compact teaser shares the page’s content width and uses
`images/binghongchen_teaser.jpg` as its background. On desktop,
the photo fades in and slides left while the name, quote, introduction, and
contact icons appear in sequence. On phones, the photo sits above the content.
The entrance runs once per page load, respects reduced-motion preferences, and
falls back to the fully visible layout without JavaScript. Direct section links
and keyboard focus skip the entrance.

The introduction restores the original icon row for email, CV, LinkedIn, Google
Scholar, X / Twitter, Xiaohongshu, and GitHub. The LinkedIn URL is still the
placeholder from `main` until a real profile URL is available. The original site credited the
[Jon Barron website template](https://github.com/jonbarron/jonbarron_website).

## GitHub Pages

The site can be served directly from the repository root. `.nojekyll` disables
Jekyll processing. The redesign is on `redesign/reference-portfolio`; preview and
review it before merging it into the branch used for GitHub Pages deployment.
