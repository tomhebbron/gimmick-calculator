# Development and deployment

[Calculator](../README.md) / Maintainer guide

## Run locally

From the repository root with Node.js 18+ and Python 3 installed, run the checks and start a static server.

```sh
node tests/calculator.cjs
node --check public/sw.js
python3 -m http.server 8080 --directory public
```

Open [localhost:8080](http://localhost:8080). The app has no build step or runtime packages. The tests execute the inline script with a minimal DOM and controlled clock. They do not emulate Safari.

## How the reveal works

A long press on **+** freezes a target minute. The app encodes local day, month, hour and minute as DDMMHHmm and subtracts the displayed product. Each tap advances one digit of that difference. The final addition uses ordinary calculator arithmetic.

## Release

Cloudflare Pages serves **pocket-sums-27** by direct upload. Both [the custom domain](https://calculator.adjacentpossibles.co.uk) and [the Pages address](https://pocket-sums-27.pages.dev) serve the same project. Each origin has its own offline cache and Home Screen installation.

1. Change the cache version in `public/sw.js` whenever a cached file changes. Update the install list if you add assets.
2. Run the checks above. With Wrangler authenticated to the project account, deploy a preview from the repository root.

   ```sh
   npx wrangler pages deploy public --project-name pocket-sums-27 --branch preview
   ```

3. Open the preview on a phone. Test ordinary addition, the fixed rehearsal, a short entry completed by tapping the display and a live minute change. Reopen offline after one online launch.
4. Release the same files to production.

   ```sh
   npx wrangler pages deploy public --project-name pocket-sums-27 --branch main
   ```

5. Check the custom domain over HTTPS. Repeat the rehearsal from the Home Screen. If necessary, roll back to the previous successful production deployment in Cloudflare Pages and reopen online.

Only upload `public/`. A Git push alone does not publish a release.
