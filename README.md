# LabTech Interactive — v1.0 prototype

Author/source: Dr. Md. Kabirul Islam, Laboratory Techniques (June 2025). Audience: MD Biochemistry residents. Four supplied standalone simulations are integrated; all eight chapters follow the source index (printed pp. ii–iii). Clinical use: educational only, not a validated clinical QC or laboratory protocol tool.

## Publish for free (no coding)
1. Unzip LabTech-PWA-v1.zip. Open the extracted labtech-pwa folder.
2. Sign in at https://github.com; create a new **public** repository named `labtech-interactive` (GitHub Free supports Pages for public repositories). Initialize with a README or use an existing empty repository you own.
3. On the repository's Code tab, select Add file → Upload files. Drag all the files **inside** the extracted folder, not the folder itself or ZIP. Keep index.html, catalog.json, all four experiments, style.css, app.js, pwa.js, sw.js, maintainer.html, manifest.webmanifest and both icons at the root. Include `.nojekyll` if visible; if your computer hides it, use Add file → Create new file, enter `.nojekyll`, and commit. You may replace the initial README with this one.
4. Commit changes to main. Go to Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save.
5. Once Pages displays the live site link, open it. Typical URL: `https://YOUR-USERNAME.github.io/labtech-interactive/`. Do not use this placeholder for a QR code; use your actual site URL. Enable HTTPS if needed.
6. Open the home page, select Save all for offline, and confirm four experiments are saved. Reopen in airplane mode, open each experiment and change its controls. Verify the back links work. Repeat on an actual Android and iPhone before sharing.
7. Android Chrome: menu → Install app / Add to Home screen. iPhone/iPad Safari: Share → Add to Home Screen, enable Open as Web App if offered. Installation availability depends on browser/platform. Desktop browser install menu if offered.

GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site and https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
Apple: https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios
Android: https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid

## QR links
Use the Copy link button next to each experiment after hosting. Paste into a QR generator or use Chrome's share/create QR option if available. Test with a phone camera. Do not rename published files or change the repository path after printing codes. Current experiment paths: `lj-westgard.html`, `cusum.html`, `colorimetry.html`, `sds-page.html`. First-time visitors need internet; a previously saved app can open its offline content while disconnected. External reference pages still require internet. QR scanning behavior depends on browser and device.

## Add a future simulation without editing code
1. Obtain a complete, self-contained and scientifically reviewed HTML simulation (inline JavaScript/CSS, no external assets; only content you have rights to publish).
2. In GitHub, download the latest catalog.json (open file → download raw file). Open the live PWA and select For educators → Open the no-code catalog editor.
3. Select the latest catalog.json and new HTML file. Choose chapter, give a unique experiment ID (e.g. 7.01), title, lowercase permanent filename (e.g. elisa.html), manual page range and short description.
4. Select Prepare download files, then click both download links. Ensure the names match exactly (your browser may add `(1)` to an existing filename; remove this suffix). The editor adds app navigation and registration to the HTML, and updates the chapter catalog. It does not write the simulation or scientifically validate it.
5. Upload the two downloaded files to the root of the repository together, replacing catalog.json and adding the new experiment. Commit, open the published site, refresh, select Save all for offline, verify updated count and test online and offline. Ask existing users to save all again after updates. Do not overwrite an existing experiment ID or file; revisions should use the same existing URL after separate review.
6. Copy the final URL and generate/test QR code. Keep a backup of catalog.json and the original simulation. GitHub commit history can help roll back a faulty release.

## Source and publication notes
- Ch 2: Levey–Jennings / Westgard pp. 52–56; CUSUM p. 56. The CUSUM simulation uses two-sided tabular CUSUM, not the exact threshold-and-reset SDI illustration in the manual. Review the distinction before publication.
- Ch 4: photometry pp. 91–95; Beer–Lambert p. 92. Ch 6: SDS-PAGE pp. 147, 157–159 (per module).
- The PDF itself is intentionally not distributed in the public prototype. The preface acknowledges textbook text, images and internet video sources; paraphrase and clear publication rights, add topic-level references, and verify algorithms, clinical context and protocols before publishing additional chapters. Original HTML computational logic is retained; integration adds navigation, manifest, offline registration and source notes.
- No analytics, login, server, or patient data storage. Local completion marks are self-reported on this device. Browser may clear storage/cache; use save all again when online.

## Verification status
Static checks passed: catalog structure and referenced assets, original inline simulation scripts unchanged, JavaScript syntax. Browser automation attempted but localhost navigation blocked by environment policy (ERR_BLOCKED_BY_ADMINISTRATOR). Real device install, live HTTPS deployment, and end-to-end offline behavior remain acceptance tests; not claimed as completed.
