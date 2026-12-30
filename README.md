# sepagian.xyz

Personal website of [sepagian](https://sepagian.xyz) — a Full Stack Engineer in Samarinda. Built with Nuxt, Nuxt Content, Tailwind CSS, HareUI, and Nuxt SEO.

## Setup

Requires pnpm (managed via `devEngines`). Install dependencies:

```bash
pnpm install
```

## Development

Start the dev server on `http://localhost:3000`:

```bash
pnpm dev
```

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `pnpm dev`      | Start the dev server                 |
| `pnpm build`    | Build for production                 |
| `pnpm generate` | Generate a static site               |
| `pnpm preview`  | Preview the production build         |
| `pnpm check`    | Run Ultracite lint and format checks |
| `pnpm fix`      | Auto-fix lint and format issues      |
| `pnpm prepare`  | Run `nuxt prepare` (postinstall)     |

## Content

Pages and writing are Markdown files in `content/`, typed by `content.config.ts` (Nuxt Content collections):

- `content/index.md` — home page
- `content/about.md` — about page
- `content/contact.md` — contact details, email, and social channels
- `content/writing.md` — writing index header and SEO
- `content/writing/*.md` — writing posts (title, date, description, SEO)

## Project Structure

```text
app/
  components/      # page shell, navbar, cards, content prose components
  composables/     # page transition and project grid reveal
  layouts/         # default layout
  pages/           # about, contact, home, project, writing routes
  plugins/         # hareui setup
content/           # Markdown content
content.config.ts  # content schema
nuxt.config.ts     # Nuxt modules, site metadata, Tailwind + HareUI
vite.config.ts     # Vite+ lint/format config (Ultracite)
```

## Tooling

Formatting and linting run through [Vite+](https://viteplus.dev/) and Ultracite (Oxlint + Oxfmt). A pre-commit hook runs `vp check`; run `pnpm fix` before committing if needed.

Check out the [Nuxt deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
