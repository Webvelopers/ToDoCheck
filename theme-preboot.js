/**
 * @fileoverview Theme preboot — synchronous setup before first paint.
 *
 * - Applies the chosen theme synchronously to prevent a flash of the wrong
 *   theme (FOUC), so it also survives a reload. It reads only the plaintext
 *   theme preference `tdc.theme` (ADR-021, written by
 *   `infrastructure/storage/theme-preference-store.js`; this classic script
 *   cannot import it, so the key and values are repeated here). Any other value
 *   falls back to the device theme.
 * - Applies the text size (ADR-022) from the plaintext preference
 *   `tdc.fontScale` (written by
 *   `infrastructure/storage/font-scale-preference-store.js`; key and values
 *   repeated here) as `data-font-scale`, so the launch and PIN screens use it
 *   too. Any other value leaves the design size. No other LocalStorage key is
 *   read.
 * - SEC-010: refuses to render inside a frame. `frame-ancestors` cannot be set
 *   from a `<meta>` CSP, so on static hosts that cannot send headers this guard
 *   is the clickjacking protection. `critical.css` hides a framed document and
 *   `main.js` does not start the app.
 * - Adds the PWA manifest link.
 *
 * The production CSP is a static `<meta>` emitted at build time
 * (`vite.config.js`, SEC-009) plus the `server.js` header; this script no
 * longer injects it. The app only runs from a server (local, public or
 * private host); opening `index.html` through `file://` is not supported.
 * It is loaded via `<script src>` so it complies with `script-src 'self'`.
 */
(function () {
  // SEC-010: clickjacking guard (comparison works even for cross-origin parents).
  try {
    if (window.top !== window.self) {
      document.documentElement.setAttribute("data-framed", "true");
    }
  } catch (_e) {
    document.documentElement.setAttribute("data-framed", "true");
  }

  try {
    var setting = "system";
    try {
      var saved = window.localStorage.getItem("tdc.theme");
      if (saved === "light" || saved === "dark" || saved === "system") setting = saved;
    } catch (_storageError) {}
    var prefersDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : false;
    document.documentElement.dataset.theme = setting === "system" ? (prefersDark ? "dark" : "light") : setting;
    document.documentElement.dataset.themeSetting = setting;
  } catch (_error) {
    document.documentElement.dataset.theme = "light";
  }

  try {
    var scale = window.localStorage.getItem("tdc.fontScale");
    // 130 and 140 % of earlier versions show as the largest size, 120 % (ADR-040).
    if (scale === "130" || scale === "140") scale = "120";
    if (scale === "70" || scale === "80" || scale === "90" || scale === "100" || scale === "110" || scale === "120") {
      document.documentElement.dataset.fontScale = scale;
    }
  } catch (_fontScaleError) {}

  try {
    var manifestLink = document.createElement("link");
    manifestLink.rel = "manifest";
    manifestLink.href = "./manifest.json";
    document.head.appendChild(manifestLink);
  } catch (_e) {}
})();
