# Vitthal Rukmini – Maharashtrian Wedding Invitation

A responsive, GitHub Pages-ready wedding invitation made with HTML, CSS and Vanilla JavaScript.

## Files
- `index.html` – semantic page structure
- `style.css` – theme, responsive layout and print styles
- `script.js` – all editable wedding data and interactions
- `assets/images/` – included local SVG artwork and photo placeholders
- `assets/music/` – place your licensed MP3 file here (optional)

## Customize the couple and event details
Open `script.js` and edit the `WEDDING` object at the very beginning:
- Names, parents, grandparents
- Wedding date and display text
- Event dates, times, venues and durations
- Venue address, Google Maps directions and embed URL
- WhatsApp number (country code + number, digits only)
- Invitation and family messages
- Couple photo paths, gallery photo paths and music path

Keep the date values in local ISO format, for example `2027-02-14T11:30:00`.
Use the same local timezone as the wedding location. The countdown reads the date from the visitor's device clock.

## Replace placeholder artwork with photographs
The supplied SVGs are intentional, local starter illustrations/placeholders, so the site has no missing image references.
1. Add optimized JPG/WebP photos under `assets/images/`.
2. Update `groom.photo`, `bride.photo` and each `gallery[].src` in `script.js`.
3. Replace `assets/images/wedding-background.svg` in the CSS background declaration if you want a photo background.
4. Keep images reasonably compressed (ideally 200–500 KB each for mobile performance).
5. Use photographs you own or have permission to publish.

## Add background music
1. Add an MP3 you have permission to use at `assets/music/wedding-music.mp3`.
2. Set `musicPath: "assets/music/wedding-music.mp3"` in `script.js`.
3. Music intentionally does not autoplay; visitors must tap the Music control.

## Features
- Welcome/open invitation transition
- Responsive navigation and smooth anchor scrolling
- Countdown timer
- Event cards generated from configuration
- Google Calendar event links
- Gallery lightbox with next/previous, keyboard arrows and mobile swipe
- Google Maps embed and directions
- Copy venue address
- Web Share API with clipboard fallback
- WhatsApp share link
- Print-friendly invitation; choose “Save as PDF” in the browser print dialog
- Back-to-top control
- Reduced-motion support and semantic/accessibility labels

## GitHub Pages deployment
1. Create a GitHub repository, e.g. `maharashtrian-wedding-invite`.
2. Upload `index.html`, `style.css`, `script.js`, and the complete `assets` folder. Keep the folder structure unchanged.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages URL to appear. Open it on a phone and desktop.
7. Test every event calendar link, directions link, WhatsApp link, photo lightbox and print-to-PDF.
8. If using a custom domain, add it under Settings → Pages → Custom domain, configure the DNS records at your domain provider, then enable **Enforce HTTPS** when GitHub makes it available.

## Notes
- Google Fonts require internet access; system fallbacks are defined.
- Google Maps embeds require internet access. Update the map URL for the actual venue.
- WhatsApp uses the configured contact number in the wa.me URL. Change it to the intended recipient number.
- The browser print dialog is used for PDF output; select “Save as PDF”.
- No backend, database, framework, build step or third-party JavaScript library is used.
