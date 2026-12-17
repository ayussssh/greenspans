# Rotaract Club of Thane Greenspans

Single-page club website. Plain HTML, CSS and JS: no build step, no dependencies.

## Updating the site

Almost everything you'll change lives in **`data.js`**: contact links, meeting details, hero slideshow photos,
the numbers in the stats band, avenues of service, core team, board, members, projects and gallery.
Edit it, save, refresh the page.

- Leave a value as `""` and the site shows *To be added* in its place.
- Dates go in as `YYYY-MM-DD` and show as `DD/MM/YYYY`. Projects with a future date get an *Upcoming* badge.
- Photos go in `images/` (e.g. `images/members/rishi-kotak.jpg`); write that path in `data.js`.
  Keep them small: hero slides 1200 × 900 px (plus a `-640` copy), team photos ~480 px square, project/gallery photos ~1000 px wide.

## Folders

File names are lowercase words joined by hyphens: a member's photo is named after them (`saloni-limaye.jpg`),
a project or event photo after the event (`seva-setu-1200.jpg`).

```
images/            web-sized photos the site uses (committed)
  brand/           Rotaract logo (black and white) and favicon
  hero/            hero slideshow: <photo>-1200.jpg + <photo>-640.jpg
  members/         one 480 px square per person; rishi-kotak-tall.jpg for the president's big card
  projects/        project cards: <project>-1200.jpg + <project>-640.jpg
  gallery/         polaroids: <photo>-1600.jpg + <photo>-900.jpg

content/           original full-size photos (on your computer only: not committed, too big for the site)
  brand/           rotaract-logo.png
  members/         <first-last>.png / .jpeg, same names as images/members/
  projects/        <project>.png / .heic, same names as images/projects/
```

The About, Join and section texts are in `index.html`; colours and layout are in `styles.css`.

## Preview

Double-click `index.html` to open it in a browser. That's it: there is nothing to install or build.

To view it on a local server instead (e.g. to open it on your phone over the same Wi-Fi), run this inside this folder:

```
python -m http.server 8080
```

then open http://localhost:8080. Press Ctrl+C to stop it.

## Publish on GitHub Pages

Push to `main`, then in the repo go to **Settings → Pages → Build and deployment**, choose
**Deploy from a branch**, branch `main`, folder `/ (root)`. The site appears at
`https://<user>.github.io/greenspans/` within a minute or two.
