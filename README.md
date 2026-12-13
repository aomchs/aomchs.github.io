# aomchs.org

Website of the [Alpharetta & Old Milton County Historical Society](https://aomchs.org).

## Common updates

You can make all of these on github.com: open the file, click the pencil, edit, and commit. The site republishes itself in a minute or two.

| To change… | Edit |
|---|---|
| Events | `data/events.toml` (instructions are at the top of the file) |
| Newsletters | Upload the PDF to `static/`, then add it to `data/newsletters.toml` |
| A closing or other notice on every page | `notice` in `config.toml` |
| Phone numbers, emails, hours | `config.toml`; also search `content/`, where a few pages repeat them in the text |
| Board of directors | `content/about.md` |
| Rental prices and questions | `templates/rent.html` |
| Gift shop items and prices | `content/gift-shop.md` |
| History pages | `content/history/` |

Past events move from "Upcoming" to "Recent" on their own. Nothing is hidden behind a separate calendar.

## Writing for our visitors

Many are older and on phones. Please keep the large type, put facts on the page rather than in a PDF or a picture, say what a link leads to, and say when a link opens a PDF.

## How it works

A static site built by [Zola](https://www.getzola.org/) with [Bootstrap 6](https://getbootstrap.com/), published to GitHub Pages by GitHub Actions on every push to `main`. Old addresses (`about.htm`, `calendar.html`, every PDF) still work, through `aliases` in each page and the original PDF names in `static/`.

```bash
zola serve    # preview at http://127.0.0.1:1111
zola build    # production build into public/

# shrink a photo for the site
ffmpeg -i photo.jpg -vf "scale='min(1600,iw)':-1" -quality 82 static/images/photo.webp
```

### Going live

1. Repository Settings → Pages → Source: **GitHub Actions**. The site appears at https://aomchs.github.io.
2. When ready to switch, enter `aomchs.org` as the custom domain there, and point the domain's web records (`A` and the `www` `CNAME`) at GitHub Pages.
3. Leave the `MX` records alone, or email to `@aomchs.org` will stop.
