# ToDoCheck

ToDoCheck is a local-first web app that combines a to-do list with reusable checklists:

- **Tasks** are one-off items: you complete them once.
- **Checklists** are routines you run again and again (packing, leaving home, weekly review). You check their items on each run and reset the list for the next one.

It runs entirely in your browser, works offline, needs no account, and keeps your data on your device. The interface is in Spanish.

This repository contains the ready-to-run production build: static files only, no installation and no build step.

## Status

Version `0.0.3-dev` is a development preview. It opens, works offline, and shows `Listo. Las tareas y listas de verificación llegarán pronto.` ("Ready. Tasks and checklists are coming soon."). The screens arrive step by step:

| Version | Adds |
| --- | --- |
| 0.1 | PIN unlock screen and encrypted storage |
| 0.2 | Tasks |
| 0.3 | Checklists |
| 0.4 | Settings and encrypted backups |
| 0.5 | Statistics |

## Run It on Your Computer

The app must be served by a web server; opening `index.html` directly from disk (`file://`) does not work. Any static file server is enough. Download or clone this repository, open a terminal in its folder, and use one of these:

| You have | Command | Then open |
| --- | --- | --- |
| Node.js | `npx http-server -a 127.0.0.1 -p 8080` | `http://127.0.0.1:8080` |
| Python 3 | `python -m http.server 8080 --bind 127.0.0.1` | `http://127.0.0.1:8080` |

Use `127.0.0.1` or `localhost`: browsers enable the offline cache only there or over HTTPS.

## Host It Online

Upload the files to any static host that serves HTTPS (for example GitHub Pages, Netlify, or your own web server). Keep the folder structure as it is. The app works from the site root or from a subfolder.

For the best protection, have the host send the security headers the app expects (a `Content-Security-Policy` equal to the one in the `<meta>` tag of `index.html`, plus `X-Content-Type-Options: nosniff`). The page already refuses to run inside a frame.

## Use It

### Install and Use Offline

- After the first visit, the app is cached and opens without a network connection.
- Browsers that support installable web apps can install it (for example, the install icon in the address bar of Chrome or Edge, or **Add to Home Screen** in Safari on iOS).
- A new version never replaces an open session: it takes effect after every app window or tab has been closed.

### How It Will Work

The following describes the planned workflow of the upcoming versions.

1. **First start:** choose a PIN of 6 to 12 digits. Each time you open the app, unlock it with that PIN. The app locks itself after a period of inactivity.
2. **Tasks:** add a task with a title, optional notes, a priority, and an optional due date. Mark it as done, or reopen it. Deleting asks for confirmation.
3. **Checklists:** create a list and add up to 200 items in any order. Check items as you go and follow the progress (for example, 3 of 5). When you are done, **reset** the list: all checks are cleared, the items stay, and the run counter goes up by one.

> **Keep your PIN safe.** The PIN is never stored. If you forget it, your data cannot be recovered without a backup.

## Your Data and Privacy

- Everything stays in your browser's storage on this device. Nothing is sent to a server, and there is no account, tracking, or telemetry.
- Your data is encrypted (AES-GCM 256) and unlocked with your PIN. A short PIN protects against casual access to the device, not against someone who copies your browser profile; a longer PIN is stronger.
- Data is stored per browser and per site address. Another browser, another device, or another address (for example `localhost` instead of `127.0.0.1`) starts empty.
- Clearing the browser's site data deletes your tasks and checklists. Encrypted backups are planned for version 0.4.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The app page, with its Content-Security-Policy |
| `app.[hash].js`, `app.[hash].css` | Application code and styles |
| `theme-preboot.js`, `critical.css` | Light or dark theme before the first paint, frame protection |
| `sw.js` | Service worker: offline cache |
| `manifest.json`, `favicon.svg` | Installable app metadata and icon |
