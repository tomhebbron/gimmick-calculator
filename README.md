# Calculator

**Four volunteers choose numbers. A fifth taps blind. Everyone’s phone gives the date and the exact time.**

[Open Calculator](https://calculator.adjacentpossibles.co.uk) · [Performance notes](docs/routine.md) · [Development and deployment](docs/deployment.md)

## Install on iPhone

Open the link in Safari, choose **Share → Add to Home Screen**, enable **Open as Web App** if offered, then tap **Add**. Launch from the new icon while online. Close it, switch to flight mode and reopen it before relying on it offline.

The audience uses their own calculators. Only the performer needs this app.

## One-minute rehearsal

1. Hold **⋯** for just over half a second. Set the fixed total to `20121415`. Tap **Done**.
2. Enter `46 × 73 × 82 × 31 =`. Check for **8,536,036**.
3. Hold **+** until it flashes. Tap any eight number keys. Read out **11,585,379**.
4. Tap **=**. Write **20121415**, then separate the digits into **20 / 12 · 14:15**.

**Before performing**, clear the fixed total, switch off rehearsal cues and tap **Done**, then **AC**. AC alone keeps your settings.

## What's in the box

| Path | Purpose |
| --- | --- |
| [public/](public/) | The four files served by Cloudflare Pages |
| [docs/](docs/) | Script, timing, recovery and release notes |
| [tests/](tests/) | Repeatable checks for the arithmetic and clock |

All calculations run locally. The app keeps history in memory until the page reloads. Anyone with the URL can inspect the method in the client code. Use it as a stage prop.
