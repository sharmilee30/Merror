# MERROR — Your Personal Styling Platform

Static multi-page site (no build step). Fonts load from Google Fonts.

## Preview on your own laptop (before going live)
- Mac: double-click `start.command`, or run `python3 server.py`
- Windows: run `python server.py` in the Merror folder
- Then open http://localhost:5173. Edits show on refresh; nothing goes live until you push.
- Google Analytics ignores local previews, so testing never pollutes the data.

## Team workflow
- Small, safe change: Pull → edit → preview locally → Commit to main → Push. Live in ~1 minute.
- Change the group should review first: in GitHub Desktop create a new branch, commit, Push, then
  "Create Pull Request". Netlify posts a Deploy Preview link on the pull request (a private test copy
  of the site). When everyone is happy, Merge the pull request and it goes live.

## Structure
- `index.html`, `whats-poppin.html`, `outfit-oclock.html`, `style-me-up.html`
- `assets/css/merror.css` — design system (colours, type, components)
- `assets/js/data.js` — **all content** (trends, launches, outfits, quiz, products, palettes). Edit here; search updates automatically.
- `assets/js/components.js` — header, footer, search, image slots
- `assets/js/home.js`, `assets/js/style.js` — page logic
- `assets/img/` — photography slots; see `assets/img/README.md` for the list of file names

## Photography
Every picture is a named slot (`assets/img/<key>.jpg`). Missing files show an art-directed placeholder, and the browser console lists what's missing.

## Demo features (clearly labelled on the site)
- **AI Styling Bot** returns sample suggestions; it does not analyse photos. To connect a real model, set before `style.js` loads:
  `window.MERROR_CONFIG={aiEndpoint:'https://your-api/style'}`. The endpoint receives multipart `image`, `occasion`, `item`, `message` and should return
  `{summary, looks:[{title,desc}], accessories:{Footwear:'..'}, products:[{name,retailer,price,url}]}`.
- **Colour palette** samples the average tone of the centre of the photo in-browser (nothing is uploaded). It is indicative only.
- Brands in Latest Launches are fictional samples; product prices are indicative; shop links open live retailer searches.
- Newsletter form stores nothing.

## Photo credits
Photos in `assets/img/` were downloaded from [Unsplash](https://unsplash.com) (free to use under the Unsplash License). They are stand-ins chosen by caption, so swap in your own shoot or licensed imagery before launch; just replace the file with the same name.
