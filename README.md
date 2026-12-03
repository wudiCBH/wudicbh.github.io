# Binghong Chen’s Personal Website

A static research portfolio with all content on one page. This redesign
adapts the layout, colors, and typography of
[Yonghan Jiao’s portfolio](https://github.com/bachmanin0vsky/bachmanin0vsky.github.io)
to Binghong’s research and personal projects.

## Preview locally

From this directory, run:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. No package installation or build step is needed.

## Edit the site

- `index.html`: introduction, education and work experience, news, research publications, personal projects, and CV links.
- `stylesheet.css`: shared styles and responsive layouts.
- `assets/hero.js`: starts the teaser entrance after the background photo loads.
- `assets/about.js`: reveals Experiences through the “More about me” button.
- `assets/news.js`: shows four news entries initially and toggles older entries and event photos.
- `project/`: six looping GIF previews and their original demonstration videos.
- `assets/`: static preview frames and self-hosted Roboto fonts, with their license.
- `images/` and `data/`: original photos, logos, and CV.

The homepage follows the original site's publication list: GIF previews on the
left, with full titles, authors, venues, and resource links on the right. Personal
projects have their own section after research. Abstracts expand in place using
native disclosure controls. Available resources follow this order: Abstract,
Webpage, arXiv/Paper, Code, Video (YouTube), X summary, and Rednote summary.
EgoX and Touch Dreaming use
the resource links listed on [Yaru Niu’s website](https://yaruniu.com/), plus
Binghong’s Rednote summaries.
GIF previews load lazily and loop without video controls. Each uses a 400 × 225
frame at 20 fps and retains the original video's full sequence. Visitors with a
reduced-motion preference see static preview images through native picture
sources. Previews and abstracts work without JavaScript. The equal-contribution
note appears beside the Research heading.

News uses short, separate milestones in newest-first order. “Show more” reveals
all entries after the first four; “Show less” collapses them again. Add new items
at the start of `#news-list`; the four-entry limit adjusts automatically. The
news dates use `[MM/YYYY]` format; research dates remain provisional. Update each
visible date and its matching `datetime="YYYY-MM"` together when editing dates.
“[show details]” expands the two event photos for the EgoX award or Jensen Huang
demo. Photos sit side by side on desktop and stack on mobile; click a photo to
view its original. Without JavaScript, all news entries and photos remain visible.

The compact teaser shares the page’s content width and uses
`images/binghongchen_teaser.jpg` as its background. On desktop,
the photo fades in and slides left while the name, quote, introduction, and
contact icons appear in sequence. On phones, the photo sits above the content.
The entrance runs once per page load, respects reduced-motion preferences, and
falls back to the fully visible layout without JavaScript. Direct section links
and keyboard focus skip the entrance.

The introduction restores the original icon row for email, CV, LinkedIn, Google
Scholar, X / Twitter, Xiaohongshu, and GitHub. The LinkedIn icon links directly to
[Binghong’s profile](https://www.linkedin.com/in/binghong-chen-003683320/). The original site credited the
[Jon Barron website template](https://github.com/jonbarron/jonbarron_website).

“More about me” is a plain gray control at the lower-right of the introduction,
below the contact icons. It opens a full-width section between the introduction
and News. Experiences has separate Education and
Employment rows, using the existing CMU, HKU, Zhejiang, and Bosch logos alongside
concise degrees or roles, dates, and mentors. HKU is listed as a visiting-student
experience; Bosch is the work entry.
The section starts collapsed, supports keyboard controls and direct links, and
stays visible if JavaScript is unavailable. “Back to introduction” closes it and
returns focus to the opening button.

## GitHub Pages

The site can be served directly from the repository root on `main`. `.nojekyll`
disables Jekyll processing. Preview changes locally before merging them into
`main` for GitHub Pages deployment.
