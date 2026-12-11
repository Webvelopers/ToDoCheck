# ToDoCheck

ToDoCheck is a local-first web app that combines a to-do list with reusable checklists:

- **Tasks** are one-off items: you complete them once.
- **Checklists** are routines you run again and again (packing, leaving home, weekly review). You check their items on each run and reset the list for the next one.

It runs entirely in your browser, works offline, needs no account, and keeps your data on your device. The interface is in Spanish.

This repository contains the ready-to-run production build: static files only, no installation and no build step.

## Status

Version `0.0.43-dev` is a development preview with the full interface: PIN screen, weekly summary, tasks, checklists and options (install the app, theme, text size, security, encrypted backups, delete all data). The app opens on **Resumen**, the first tab, with your tasks by status, your lists, and the tasks and lists completed each week for the last 8 weeks. On phones the tabs are at the bottom; on an iPad in landscape, a laptop or a desktop they move to a side bar, and **Resumen** shows **Tareas y listas** and **Actividad** in two equal columns. The app is made for phones in portrait: a phone turned sideways shows **Gira el teléfono**, and **Seguir en horizontal** keeps landscape until the next reload.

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
- Install it as an app from **Opciones → App → Instalar app**. Installing requires an HTTPS address (or `localhost`).
  - **Chrome, Edge and Brave on Android or a computer:** the button opens the browser's install dialog.
  - **Safari or Brave on iPhone and iPad:** the button shows the steps. Tap **Compartir** (in Brave, open the **•••** menu first), choose **Añadir a pantalla de inicio**, then **Añadir**. On iOS 16.3 or earlier, only Safari can do this.
  - **Safari on a Mac:** **Archivo → Añadir al Dock**.
- Once installed, the app opens full screen from its own icon. The row then shows a green check, **App instalada** and the version (for example **Versión 0.0.9**); before installing, the version is under the row.
- When a new version is published, the app shows **Nueva versión disponible**. **Actualizar** saves your changes, switches to the new version and asks for your PIN again; **Más tarde** keeps the current version, and **Opciones → App → Actualizar a la nueva versión** stays available. Without a choice, the new version starts once every app window or tab has been closed.

### How It Works

1. **First start:** create a 6-digit PIN and repeat it. Each time you open the app, unlock it with that PIN. The app locks itself after a period of inactivity (5 minutes by default).
2. **Wrong PINs:** after the third mistake, the next attempt waits 30 seconds, then 1, 5, 15 and 30 minutes, then 1 hour. The wait continues after a reload; only the right PIN resets it.
3. **Resumen (summary):** the first tab, and the one the app opens on. Under **Tareas y listas**, the **Tareas** card shows a donut of your tasks **Pendientes**, **En proceso** and **Completas**, with the share completed in the middle and a legend with each count and percent; tap a status to open **Tareas** on it, or the total to open **Tareas**. The **Listas** card shows a bar of your lists by status, with a legend whose statuses open **Listas**, and the items checked across all lists; its total opens **Listas**. Below, **Actividad** shows "Aún no hay actividad" until you complete something, and the chart once you have completions in two weeks: this week's completed tasks and lists in large type, compared with the week before, and a column per week for the last 8 weeks (tasks and lists, with the average line). Tap a column to see that week. **Racha** shows the weeks in a row with at least one completed, as a ring; **Media semanal**, the weekly average and the record. Only these weekly totals are stored.
4. **Tareas (tasks):** press **+** to add a task with a title, optional notes, a priority, an optional due date, time, alarm and repeat (**Repetir**: every day, week, month or year), and a status. **Subtareas** breaks a task into steps (up to 50): type in **Añadir subtarea** and press Enter, check each step when done, move it with **Subir** and **Bajar**, and the list shows how many are checked (**2 de 5**); checking every step does not complete the task. **Etiquetas** groups tasks (up to 10 tags): type in **Añadir etiqueta** and press Enter or a comma, or tap a tag you already use; each task shows its tags, and the row of tags under the tiles shows only the tasks with one tag (**Todas** shows them all again). **Enlace** keeps one web address (`http` or `https`); the list shows its site, and **Abrir enlace** in the task opens it in another tab. **Marcada** flags a task apart from its priority (an orange flag after its title), and **Marcadas**, in the row under the tiles, shows only the flagged tasks; the row shows one filter at a time. An existing task ends with **Historial**: when it was created, last changed and completed. The list shows the first three lines of a task's notes, with a bullet for each line that starts with `-`. Completing a repeating task brings it back, pending, on its next date, with its steps unchecked. **Hoy**, **Mañana** and **En una semana** fill in the due date; in **Completas**, **Eliminar completadas** moves every done task to the trash at once. The alarm beeps while the app is open; with the app closed nothing can ring, so after every PIN the app lists each task whose alarm time has passed, however old, until you tap **Completar** or turn its alarm off; **Posponer 10 min** makes a ringing alarm ring again 10 minutes later while the app is open. The tiles at the top filter pending, in-progress and completed tasks; tasks with the nearest due date come first, and overdue ones say **Vencida**; **Orden → Manual** lists tasks in your own order instead, with new tasks on top, and **Editar** there shows **Subir** and **Bajar** on each task (**OK** hides them); **Buscar** filters tasks by title, notes, steps, tags or link, and lists by name or items; tap a task's circle to move it forward, tap the task to see it, read-only (you can check its steps there), and **Editar** there to change or delete it. A deleted task goes to the **Papelera** (trash); right after a delete, **Deshacer** brings it back at once.
5. **Listas (checklists):** create a list and add up to 200 items; a list opens floating over **Listas**, as a task does, and × or a drag down closes it. Every list is shown under **Mis listas**, each with its status: **Pendiente** (nothing checked), **En proceso** or **Completa**. **Orden** lists them by **Estado** (pending first, then in progress, then complete) or by **Nombre** (A to Z). Check items as you go and follow the progress ring, or check them all with **Completar lista**. **Editar** turns the list's name into a field at the top (Enter saves it, Esc puts it back), and lets you change an item's text, move items up or down, and delete them; **Duplicar lista** makes an unchecked copy. When you are done, **reset** the list: all checks are cleared, the items stay, and the run counter goes up by one.
6. **On a touch screen:** besides the buttons, drag the top of a sheet down to close it; swipe a task to the left for **Marcar** and **Eliminar** (all the way deletes it) or to the right to move it to its next state; swipe a list to the left for **Eliminar** or to the right to complete it (as **Completar lista** in the list does); in the **Papelera**, swipe a row to the right to restore it or to the left to delete it for good (it asks first); swipe the **Deshacer** bar away. A delete still goes to the **Papelera**.
7. **Opciones (options):** choose the theme (Sol, Luna or Tierra, kept after a reload), make the text smaller or larger with **−** and **+** (70 to 120 %, also on the PIN screen), change the PIN, set the auto-lock time (a tap on a time saves it), see your last backup and whether the browser keeps your data, open the **Papelera**, which floats over **Opciones** (deleted tasks and lists stay 30 days: restore them, delete them for good, or empty it), turn on **Avisos del sistema** (a system notification for alarms, without the task title, while the app is open in the background), see how much of the browser storage the app uses (**Espacio usado**), export or import an encrypted backup, or delete all data. With data and no backup in 14 days, or with the storage space over 80 %, an orange dot on **Opciones** reminds you to act.

> **Keep your PIN safe.** The PIN is never stored. If you forget it, your data cannot be recovered without a backup.

## Your Data and Privacy

- Everything stays in your browser's storage on this device. Nothing is sent to a server, and there is no account, tracking, or telemetry.
- Your data is encrypted (AES-GCM 256) and unlocked with your PIN. A short PIN protects against casual access to the device, not against someone who copies your browser profile; a longer PIN is stronger.
- You can keep the app open in several tabs, or installed and in a tab: each one shows what the others save, and a tab with an older copy never overwrites newer data.
- Data is stored per browser and per site address. Another browser, another device, or another address (for example `localhost` instead of `127.0.0.1`) starts empty.
- A backup file is encrypted with its own 6-digit PIN. Keep the file somewhere safe: whoever gets it can try every PIN offline.
- The failed-PIN counter, the chosen theme and the text size are stored without encryption, because they are needed before unlocking. They contain none of your tasks or checklists.
- Clearing the browser's site data deletes your tasks and checklists; export a backup first if you need them. The app asks the browser to keep its data, but browsers decide on their own; installing the app makes a removal less likely.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The app page, with its Content-Security-Policy |
| `app.[hash].js`, `app.[hash].css` | Application code and styles |
| `theme-preboot.js`, `critical.css` | Light or dark theme before the first paint, frame protection |
| `sw.js` | Service worker: offline cache |
| `manifest.json`, `favicon.svg` | Installable app metadata and icon |
