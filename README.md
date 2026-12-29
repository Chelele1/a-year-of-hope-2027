# A Year of Hope 2027

A mobile-friendly, offline PWA containing the 52 passages from the provided PDF with all six original illustrations and the original copyright and credit text at the bottom of the app.

## GitHub setup

Upload the contents of this folder (index.html, app.js, passages.js, style.css, manifest.json, service-worker.js, assets/) at the root of the repository. GitHub Pages serves the web app when enabled in Settings > Pages (deploy from branch, main / root). A Pages site may be publicly accessible; the PDF includes copyrighted text and artwork, so obtain appropriate permission before making it public. For personal use, keep the repository private and use an appropriate private hosting arrangement.

Open the deployed URL in Safari on iPhone, choose Share > Add to Home Screen. After the first successful online load, the app can operate offline.

## Reading progress

- Week 1 begins January 4, 2027; Week 52 ends January 2, 2028.
- Weekly passage shows the current or last selected week and its dates. All 52 weeks lets you jump to any passage.
- The selected week and read checkmarks are saved on the device. If the last selection was the current week, the app advances automatically when the next week begins; if browsing a different week, the app restores it. "Go to current week" always jumps to the scheduled passage.
- Clearing Safari website data, moving to a new domain, or deleting the web app may remove local saved progress. No account or cloud synchronization is required or included.
- Optional Scriptable-widget.js provides a native widget: copy into Scriptable, save, and choose the script in a medium Scriptable Home Screen widget. iOS controls exact refresh timing. The interactive app contains the original illustrations and copyright footer; the optional widget is text-only.

Scripture quotation and artwork credits are displayed in the app footer exactly as supplied.
