# Ait Suleiman-Ex — Website

A website in four languages (Arabic, French, English, Turkish) with a WhatsApp button that floats on the page.

## Files
- `index.html` — the page
- `style.css` — colors and layout (change the colors at the top of the file)
- `script.js` — the texts in all 3 languages, the WhatsApp number and the popup
- `images/` — logo and photos
- `videos/` — the presentation video (`presentation.mp4`) and its cover image (`presentation.jpg`)

## Put it online with GitHub Pages (free)
1. Create an account at https://github.com (or sign in to yours).
2. Click **+** (top right) → **New repository**.
   - Name: `aitsuleiman-ex` (or `YOURUSERNAME.github.io` if you want the address to be just `https://YOURUSERNAME.github.io`)
   - Choose **Public**, then click **Create repository**.
3. On the new page, click **uploading an existing file**.
4. Unzip the folder on your computer. Drag **everything inside it** (index.html, style.css, script.js, README.md and the `images` folder) into the page. Then click **Commit changes**.
5. Go to **Settings** → **Pages** (in the left menu).
   - Under "Branch", choose **main** and **/ (root)**, then click **Save**.
6. Wait 1–2 minutes and refresh. Your site's address appears at the top:
   `https://YOURUSERNAME.github.io/aitsuleiman-ex/`

## Change something later
- **WhatsApp number:** at the top of `script.js` → `WHATSAPP_NUMBER = "212660576239"` (country code, no + and no spaces).
- **Texts:** in `script.js`, inside `ar`, `fr` and `en`.
- **Photos:** replace the files in `images/` and keep the **same names**:
  `hero.jpg` (big top photo, wide, about 1920×1080), `gold.jpg`, `silver.jpg`, `copper.jpg`, `iron.jpg` (about 800×600).
  Free photos: https://www.pexels.com or https://unsplash.com (search "mining truck", "gold nuggets", "copper ore"...).
  On GitHub, open the `images` folder → **Add file** → **Upload files** → drop the new photo with the same name → **Commit changes**.

## Replace the video
Upload a new file named exactly `presentation.mp4` into the `videos` folder (under 25 MB). To change the cover picture, replace `presentation.jpg`.

## Language
The site opens in the visitor's phone/browser language (Arabic, French, English or Turkish), and in Arabic for every other language. Texts for each language are in `script.js` (`ar`, `fr`, `en`, `tr`).

## Your own domain name (optional)
If you buy a domain (for example `aitsuleiman-ex.com`), add it in **Settings → Pages → Custom domain**, and follow GitHub's instructions for the DNS settings.
