# QRCraft Pro

A professional, client-side QR code generator built with vanilla HTML, CSS, and JavaScript. No backend, no database, no sign-up required. Generates, customises, and exports QR codes entirely in the browser.

---

## Live Demo

Deploy on Vercel in one click by importing this repository. A live URL will be assigned automatically.

---

## Features

- Generate QR codes from URLs, social media profiles, uploaded files, and plain text
- Real-time social profile URL preview as you type your handle
- Drag-and-drop file upload with client-side encoding
- Customisable QR colour, background colour, output size, and error correction level
- Download as PNG (raster) or SVG (vector, print-ready)
- Native Web Share API support for sharing directly from mobile
- Copy encoded link to clipboard in one click
- Animated scan-line preview after generation
- Fully responsive — works on desktop, tablet, and mobile
- No data is sent to any server — all processing happens in the browser

---

## Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Markup     | HTML5                                   |
| Styling    | CSS3 (custom properties, Grid, Flexbox) |
| Logic      | Vanilla JavaScript (ES2020)             |
| QR Engine  | qrcodejs (MIT licence, CDN-loaded)      |
| Typography | Inter — Google Fonts                    |
| Hosting    | Vercel (static deployment)              |

No frameworks. No build step. No Node.js required.

---

## Project Structure

```
qr-generator/
├── index.html      # Application markup, SEO meta tags, structured layout
├── styles.css      # Design system, component styles, responsive breakpoints
└── script.js       # Tab logic, file handling, QR generation, downloads
```

---

## Getting Started

### Run locally

Clone the repository and open the file directly in a browser — no server or install required.

```bash
git clone https://github.com/Shahidshaik999/QR_code_generator_for_any_files_by_shahid.git
cd QR_code_generator_for_any_files_by_shahid
```

Then open `index.html` in any modern browser.

### Deploy to Vercel

1. Push this repository to GitHub (already done).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New Project** and import this repository.
4. Leave all settings at their defaults and click **Deploy**.
5. Your app is live on a `.vercel.app` URL within 30 seconds.

### Add a custom domain

1. Purchase a `.com` domain from Cloudflare Registrar (~$10/year).
2. In your Vercel project, go to **Settings > Domains**.
3. Add your domain and follow the DNS instructions provided.
4. SSL is provisioned automatically at no additional cost.

---

## Input Modes

### URL
Accepts any valid web address. Automatically prepends `https://` if the protocol is omitted. Quick-fill shortcuts available for common platforms.

### Social
Select a platform from the grid, enter your username, and the full profile URL is constructed automatically. Supports Instagram, X (Twitter), TikTok, YouTube, LinkedIn, GitHub, Facebook, and Snapchat.

### File
Accepts any file type via drag-and-drop or the file browser. Files are read client-side using the FileReader API and encoded as a data URL. Suitable for small files only — for files larger than a few kilobytes, upload to Google Drive or Dropbox and use the share link in the URL tab instead.

### Text
Accepts any plain text up to 500 characters. Useful for WiFi credentials, contact information, physical addresses, or short messages.

---

## Customisation Options

| Option           | Description                                          | Default     |
|------------------|------------------------------------------------------|-------------|
| QR Colour        | Foreground colour of the QR modules                  | #000000     |
| Background       | Background fill colour                               | #ffffff     |
| Size             | Output dimension in pixels (200, 256, 320, or 512)   | 256 x 256   |
| Error Correction | Data redundancy level (L 7%, M 15%, Q 25%, H 30%)    | Medium      |

Higher error correction levels allow the QR code to remain scannable even if partially obscured, but produce a denser, more complex pattern.

---

## Export Formats

**PNG** — Raster image exported directly from the HTML canvas element. Suitable for digital use, social media, and presentations. Downloads to the browser's default Downloads folder or the device gallery on mobile.

**SVG** — Scalable vector graphic derived from the canvas pixel data. Resolution-independent and suitable for print, signage, and large-format output. Generated entirely client-side with no external dependency.

---

## Browser Compatibility

| Browser         | Support |
|-----------------|---------|
| Chrome 90+      | Full    |
| Firefox 88+     | Full    |
| Safari 14+      | Full    |
| Edge 90+        | Full    |
| Mobile Chrome   | Full    |
| Mobile Safari   | Full    |

The Web Share API (used for the Share button) requires a secure context (HTTPS) and is supported on Chrome for Android and Safari on iOS. It degrades gracefully on unsupported browsers.

---

## Privacy

This application performs all operations client-side. No data — URLs, file contents, text, or usage information — is transmitted to any external server. There are no analytics scripts, tracking pixels, or third-party data collection of any kind beyond the Google Fonts stylesheet and the qrcodejs library loaded from jsDelivr CDN on page load.

---

## Roadmap

- Logo overlay support (embed an image in the centre of the QR code)
- Batch generation from a CSV file
- QR code history stored in localStorage
- Dark mode toggle
- PWA support for offline use

---

## Licence

MIT Licence. Free to use, modify, and distribute for personal and commercial projects. Attribution appreciated but not required.

---

## Author

Built by Shahid Shaik. Contributions and issue reports are welcome via GitHub.
