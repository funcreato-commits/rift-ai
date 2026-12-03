RIFT.AI LANDING PAGE — STATIC HTML/CSS/JS

Contents
- index.html       Main landing page
- style.css        Responsive visual design and animations
- app.js           Navigation, product tabs, reveal animations and download config
- assets/          The two supplied Rift.ai concept images

HOW TO RUN
1. Extract the ZIP.
2. Open index.html in a browser, or upload the complete folder contents to your web hosting public folder.
3. Keep the assets folder beside index.html.

CONFIGURE THE REAL APK DOWNLOAD
Open app.js and edit RIFT_CONFIG:
  apkUrl: "https://your-domain.com/path/rift-ai.apk"
  version: "1.0.0"
  fileSize: "28 MB"
  releaseNotesUrl: "https://your-domain.com/release-notes"

The download button is intentionally disabled until a real APK URL is provided.
The displayed market rows, balances, scores and chart visuals are illustrative demo content, not live market data.

BEFORE PRODUCTION
- Replace placeholder documentation/legal/support links with your official pages.
- Confirm actual network support, custody model, Firebase rules, authentication and security claims.
- Publish a real privacy policy, terms and risk disclosure.
- Test the APK URL and app compatibility on supported Android devices.

NOTES
- Built with plain HTML, CSS and vanilla JavaScript.
- No build step, React, Node.js server or package installation is required.
- Google Fonts and Lucide icons load from their CDNs; the page remains structured if those services are unavailable.
