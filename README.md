# Magic Notebook — Website

Official website for **Magic Notebook** — a calm, writing-first desktop app for bloggers, journalists, and authors.

[**Download for macOS**](https://github.com/Magic-Notebook/updates/releases/latest)

<a href="https://apps.microsoft.com/detail/9nb0qng2kd8z?cid=github_repo" target="_self" >
  <img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200" alt="Download from Microsoft Store" />
</a>

**Website principles:** static-first, content-first, minimal JS.

## Stack

- Astro (SSG)
- Native `.astro` templates
- Markdown / Content Collections
- CSS + PostCSS
- GitHub Pages (static deploy)

## Structure

- `/` — landing
- `/whats-new/` — releases
- `/support-project/` — make your donation
- `/contact-us/` — feedback form
- `/ru/*` - Russian version

### Deploy

1. `pnpm -s ci:local`
2. Commit → Push.
3. The deployment is triggered automatically via .github/workflows/deploy.yml

## Commands

| Command                        | Action                                                     |
| :----------------------------- | :--------------------------------------------------------- |
| `pnpm dev -- --host`           | Starts local dev server at `localhost:4321`                |
| `pnpm exec astro dev stop`     | Stop astro if another astro dev server is already running. |
| `pnpm install`                 | Installs dependencies                                      |
| `pnpm build`                   | Build your production site to `./dist/`                    |
| `pnpm preview`                 | Preview your build locally, before deploying               |
| `pnpm astro ...`               | Run CLI commands like `astro add`, `astro check`           |
| `pnpm astro -- --help`         | Get help using the Astro CLI                               |
| `pnpm outdated --format table` | Shows a table of outdated dependencies in the project      |

## Contact Form

The website stays on GitHub Pages. The feedback form posts to a standalone
Cloudflare Worker endpoint:

```txt
https://feedback.magic-notebook.com/contact
```

The endpoint code lives in:

```txt
workers/contact.js
```

Required Cloudflare settings:

- `GITHUB_ISSUES_TOKEN` — Worker secret with write access to repository issues.
- `CONTACT_EMAIL` — Cloudflare Email Sending binding for fallback notifications.
- `CONTACT_EMAIL_FROM` — verified sender address on the Magic Notebook domain.
- `CONTACT_EMAIL_TO` — verified recipient address for fallback notifications.

Optional Cloudflare settings:

- `CONTACT_RATE_LIMIT` — KV namespace binding for per-IP rate limiting.
- `CONTACT_GITHUB_OWNER` — defaults to `supervova`.
- `CONTACT_GITHUB_REPO` — defaults to `magic-notebook`.
- `CONTACT_GITHUB_LABELS` — defaults to `feedback,website`.
- `CONTACT_ALLOWED_ORIGINS` — defaults to `https://magic-notebook.com,https://www.magic-notebook.com`.
- `PUBLIC_CONTACT_ENDPOINT` — build-time override if the Worker URL changes.

## Deployment

### Paddle sandbox checkout

`/checkout-sandbox/` uses Paddle.js with a public test token and hard-coded sandbox
mode. It is excluded from the sitemap, has no analytics, and uses noindex.

After publishing, set **Paddle Sandbox → Checkout → Checkout settings → Default
payment link** to `https://www.magic-notebook.com/checkout-sandbox/`.
Do not use this page for the live account.

Start from Get Pro in the app: the proxy attaches the authenticated user to the
transaction and Paddle adds `_ptxn` to the link. Without it, the page only shows
instructions. Test failed loading, closing checkout, and a sandbox payment.
After payment, reopen the assistant to check Pro status: only the signed server
webhook activates the subscription, never this page.

This change prepares files only; publication and Paddle configuration are separate.

Automatic via GitHub Actions → GitHub Pages. The feedback endpoint is deployed
separately as a Cloudflare Worker.
