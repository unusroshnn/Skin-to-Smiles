# Skin to Smiles Multispeciality Website

A responsive clinic website using HTML, CSS, browser JavaScript, and Node.js/Express. The supplied layout is already arranged correctly: the homepage and its CSS/JS are inside `public/`, and the server is at the project root.

## Run in VS Code on Windows

1. Extract this ZIP to a normal folder (not inside another `assets` folder).
2. In VS Code choose **File → Open Folder** and select the extracted `skin-to-smiles` folder containing `package.json`.
3. Open **Terminal → New Terminal** and run:

   ```powershell
   npm install
   npm start
   ```

4. Open `http://localhost:3000` in Chrome.
5. Stop the server with `Ctrl+C` in the terminal.

If port 3000 is already in use, stop the earlier Node server terminal first, or close the old Node process before starting another copy.

## Project layout

- `server.js` — Express server and appointment endpoint
- `public/index.html` — website page
- `public/styles.css` — responsive design
- `public/script.js` — menu and appointment form behavior
- `public/assets/clinic-logo.png` — clinic logo
- `public/assets/clinic-banner.png` — clinic banner image
- `data/appointments.json` — local demo submissions, created automatically

## Important appointment and privacy note

This package is for local preview/testing. The appointment form saves requests to a local JSON file; it does **not** send email or confirm a booking. Do not use it to collect real patient information or publish it as-is. Before going live, connect a secure managed database and clinic-approved email workflow, add HTTPS, spam/rate controls, access restrictions, backups, and an appropriate privacy notice. Keep credentials in hosting environment settings; never share or commit passwords or app passwords. If an app password was previously exposed, revoke it and create a new one.
