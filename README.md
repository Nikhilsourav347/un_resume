# Beyond the Resume — The Human Edition

An editorial personal portrait for **G Nikhil Sourav**, Vol. 01 / 2026. Static, responsive, and self-contained: no login, database, remote fonts, tracking, or audio autoplay.

## Local preview

```powershell
npm.cmd install
npm.cmd run dev
```

Open **http://localhost:5173/un_resume/**. On macOS/Linux, use `npm` instead of `npm.cmd`.

## Make it yours

- **Personal copy, films, artists, song credits, links, quotes, photograph, and palette:** edit [`src/content.js`](src/content.js). The supplied personal statements remain editable draft copy.
- **Website compositions and headings:** [`src/App.jsx`](src/App.jsx) and [`src/styles.css`](src/styles.css).
- **Original artwork:** [`src/Art.jsx`](src/Art.jsx). There is no generated personal photograph.
- **Movie posters and artist photos:** [`src/artwork-manifest.json`](src/artwork-manifest.json), with local files in `public/artwork/`. Change the manifest's `file`, `source`, credit, and license fields to replace an image. The main site and magazine use the same images.
- **Download layouts:** [`src/Editions.jsx`](src/Editions.jsx) and [`src/editions.css`](src/editions.css).
- **Export behavior:** [`src/export.js`](src/export.js).
- **Page title and search/social description:** [`index.html`](index.html).

To add your real photograph, put `portrait.jpg` in `public/` and set `photo: '/portrait.jpg'` in the content file. For deployment under a subdirectory, use relative paths such as `./portrait.jpg`.

To replace a movie poster or artist photo, put an image you have permission to use in `public/artwork/` and update its record in `src/artwork-manifest.json`. Use same-origin assets for reliable image exports. A remote image needs an appropriate `Access-Control-Allow-Origin` response from its server; a URL being publicly viewable does not grant reuse rights or canvas access. The original abstract movie studies remain available as a fallback by removing the matching manifest record.

## Working editions

Use **TAKE MY STORY WITH YOU** at the end of the story, or **TAKE MY STORY** in the desktop header.

| Edition                  | Output                                                                                                     |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Personal identity poster | 1440 × 2560 PNG, purpose-designed with the full requested selection                                        |
| Social portrait          | 1080 × 1350 PNG                                                                                            |
| Social square            | 1080 × 1080 PNG                                                                                            |
| Digital magazine         | 8 individually composed, printable PDF pages                                                               |
| Complete story           | 2× resolution vertical PNG, or a ZIP of ordered chapter PNGs when the full page exceeds safe canvas limits |
| Three featured quotes    | Three distinct 1080 × 1350 PNG posters                                                                     |
| Copy/share               | Copies the current story URL; invokes native sharing on supported devices                                  |

Exports wait for local fonts and images. The PDF uses high-resolution image pages to preserve the exact editorial typography; its text is not selectable. The complete-story export uses your current responsive reading layout. A ZIP is deliberate for very long pages, rather than silently creating a blank or truncated image. Localhost links only work on your own computer; deploy to get a permanent public link.

## Artwork and reference notes

The local review version now contains **all five actual movie posters and photographs of all four artists**, as requested. Images are stored locally and work in the PNG and PDF exports. Source credits are included on the website, in the music chapter's exports, and in [`public/artwork-credits.html`](public/artwork-credits.html).

**Before public publication:** the five movie poster files are identified by Wikipedia as non-free editorial images. Wikipedia's fair-use rationales do not grant a reuse license to this website. Sai Abhyankkar's photo is from his All About Music speaker profile; no public reuse license was found. Obtain permission or replace these six images with appropriately licensed assets before deploying this image edition publicly. Their inclusion does not mean those assets are cleared for unrestricted reuse.

The [Baththa poster reference](https://en.wikipedia.org/wiki/File:Baththa_poster.jpg) was successfully retrieved for this update and is now included. The other poster sources and all rights metadata are recorded in the manifest. Original files are unchanged and displayed in fitted frames.

- Billie Eilish: Raph_PH, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0), via Wikimedia Commons.
- The Weeknd: Brian Ziff, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via Wikimedia Commons.
- Pradeep Kumar: Labuwiki, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via Wikimedia Commons.
- Sai Abhyankkar: [All About Music artist speaker portrait](https://www.allaboutmusic.in/aayushman-sinha/), public reuse permission pending.

The spider-inspired mask and other vector compositions remain original illustrations. There is no generated photograph of Nikhil. Film and character names belong to their respective owners.

Catalog references checked during implementation:

- [WILDFLOWER — Billie Eilish](https://music.apple.com/us/song/1739659144) and [lovely — Billie Eilish & Khalid](https://music.apple.com/us/album/lovely-single/1369379667).
- [After Hours — The Weeknd](https://music.apple.com/us/song/1505683983).
- [Dude — Sai Abhyankkar](https://music.apple.com/us/album/dude-original-motion-picture-soundtrack/1848715390) and [Baththa — Sai Abhyankkar](https://music.apple.com/us/album/baththa-original-motion-picture-soundtrack/6818555484). Both are presented as favorite soundtracks, without inventing favorite individual tracks.
- [Poo Avizhum Pozhudhil — Pradeep Kumar](https://music.apple.com/us/song/916419717).
- [Kannamma, from Kaala](https://music.apple.com/us/album/kaala-tamil-original-motion-picture-soundtrack/1702949721) credits Pradeep Kumar, Ananthu, and Dhee. The film qualifier distinguishes it from other songs with the same title.
- [Idhayam Love (Megamo Aval)](https://music.apple.com/us/song/1278960433) is the catalog title, credited to Santhosh Narayanan, Pradeep Kumar, and Ananthu.
- Film references are linked individually from the gallery and stored in the content configuration. The five films and their order match the supplied brief.

No personal memories, ratings, achievements, contact details, or biographical details were invented. The supplied motivational quote is not assigned an unverified author. Featured film quotations retain the user's wording and attribution.

Fonts are bundled locally through Fontsource: Bebas Neue, Space Grotesk, and Instrument Serif. Their license files are included with the installed font packages. UI symbols use Lucide.

## Build and deploy

```powershell
npm.cmd run build
npm.cmd run preview
```

The complete deployable site is in **`dist/`**. All assets are bundled. The Vite base is `/un_resume/` for the project's GitHub Pages URL.

### GitHub Pages

The public URL is **https://nikhilsourav347.github.io/un_resume/**. In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Do not publish the raw `main` branch root: its `index.html` points to development JSX, which GitHub Pages cannot compile.

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) installs dependencies, builds with Vite, verifies the built assets, and deploys **only `dist/`**. Every push to `main` triggers deployment; it can also be run manually from the Actions tab. Build output stays out of Git.

Use `npm.cmd run test:pages` after building to check the production entry, repository asset paths, local images, fonts, and credits. `node tests/pages-smoke.mjs` checks the site in a browser at `http://localhost:4173/un_resume/`; set `PREVIEW_URL` to the public URL to verify a deployment.

For a permanent sharing link:

1. Run `npm.cmd run build`.
2. For GitHub Pages, push to `main` and let the workflow deploy. For a different static host's domain root, first build with `npm.cmd run build -- --base ./`, then upload the **contents of `dist/`**. With Netlify Drop, drag the `dist` folder into its manual deployment area.
3. Open the host's HTTPS URL and use the website's copy/share button. Optionally attach your own domain in the host's dashboard.

No service keys, backend, or environment secrets are required. GitHub Pages is deployed by the repository workflow above.

Official hosting references: [Netlify manual deployment](https://docs.netlify.com/deploy/create-deploys/) and [Vite static deployment](https://vite.dev/guide/static-deploy).

## Verification

```powershell
npm.cmd test
```

The QA script uses a test-owned headless Chrome instance and the running local preview. It checks desktop (1440px), tablet (768px), mobile (390px), and small mobile (320px), chapter navigation, heading overflow, keyboard dismissal, clipboard behavior, native-share integration, local asset loading, all eight download options, PNG dimensions, PDF page count, and ZIP chapter integrity. It saves screenshots and actual downloaded artifacts in `test-results/`.

Set `BROWSER_PATH` if Chrome is installed elsewhere. Set `PREVIEW_URL` to test another preview address. The default Windows Chrome path is `C:/Program Files/Google/Chrome/Application/chrome.exe`.

`node tests/render-pdf.mjs` renders the downloaded PDF to PNGs for visual inspection. The magazine is designed with deliberate page breaks and consistent folios. The site respects reduced motion and retains its layout when motion is disabled. There are no fake music playback controls.

`node tests/accessibility.mjs` runs the axe WCAG A/AA scan. `node tests/motion.mjs` checks the skippable opening, reading progress, and pause/resume motion control. The footer's motion control is hidden when reduced motion is enabled by the operating system.
