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

Cloudflare Pages watches this repository through the GitHub App. The project is [gimmick-calculator](https://gimmick-calculator.pages.dev). The production address is [calculator.adjacentpossibles.co.uk](https://calculator.adjacentpossibles.co.uk).

| Push to | Result |
| --- | --- |
| A feature branch | Preview URL under the Pages project's Deployments tab |
| `main` | Production deployment after both checks pass |

Cloudflare runs `node tests/calculator.cjs && node --check public/sw.js` from the repository root. Only `public/` is published. No deployment token is required in GitHub.

1. When cached files change, bump the cache version in `public/sw.js`. Update the install list for new assets.
2. Push a branch and open its preview on a phone. Test ordinary addition, the fixed rehearsal, display recovery and a live minute change.
3. Merge to main. Match the production deployment's commit hash to GitHub before checking the custom domain.
4. Open the installed app online before testing offline. Preview and production have separate caches.

If a build fails, inspect the Pages build log. If a successful release breaks the routine, roll back to the previous working production deployment in Pages and revert the offending change in GitHub before the next push.
