# Browser Stats

A super simple Cloudflare Worker project that measures and displays the visitor's key browser dimensions.

## Features

- **Viewport Size:** `window.innerWidth` x `window.innerHeight`
- **Agilent Screen Size:** `screen.width` x `screen.height`
- **Window Outer Size:** `window.outerWidth` x `window.outerHeight`
- **Pixel Ratio:** `window.devicePixelRatio`
- **User Agent:** Displays the raw user agent string.

## Project Structure

- `index.html`: Standalone HTML file for local testing.
- `worker.js`: Cloudflare Worker script that serves the HTML content.
- `wrangler.toml`: Configuration for Cloudflare deployment.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed.
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) installed (`npm install -g wrangler` or use `npx`).

### Running Locally

To start the Cloudflare Worker development server:

```bash
npx wrangler dev
```

This will start a local server (usually at `http://localhost:8787`) where you can view the application.

### Deployment

To deploy to your Cloudflare account:

```bash
npx wrangler deploy
```

## License

MIT
