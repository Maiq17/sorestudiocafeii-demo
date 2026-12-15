# SORE Studio Café

A static portfolio demo for a fictional Malaysian café.

## Local preview

Run `npm start` with Node.js and PHP installed. Open http://127.0.0.1:8080 and restart after source changes.

## Cloudflare Pages

Connect this repository to Pages and use these build settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Repository root |

Only Node.js is needed to build the static site. No runtime secrets or database are required.

Edit the menu and contact fields in `build.mjs`. Leave contact URLs empty for the demo. The photos and botanical illustrations are AI-generated. Font licences are in `fonts/`.
