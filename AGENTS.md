## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Writing docs

Content docs follow the Diátaxis four types (Tutorial / How-to / Reference / Explanation).
Before writing, read `.github/skills/orion-docs-authoring/SKILL.md` — it holds the type-selection
matrix, target directories, hard rules, and the pitfalls (e.g. never create an undeclared locale
directory such as `zh-cn/`, it produces 404 ghost routes).

When writing or reviewing a feature/module manual (purpose, buttons/controls, task steps), also read
`.github/skills/orion-feature-manual/SKILL.md` — it defines the strict Explanation / Reference / How-to /
Tutorial split. Not every module has a how-to; steps are written per user goal, never as a module tour.

After writing, run the mechanical rule check:

```
npm run docs:lint src/content/docs/howto/build/workspace.mdx
```

## Deployment

Production docs live at `oriorion.cn:/usr/share/nginx/oriorion/docs` (served at `https://www.oriorion.cn/docs/` via `/etc/nginx/conf.d/homepage.conf`, alongside the main site). See [docs/deployment.md](docs/deployment.md) for full build, upload, Nginx, verification, and rollback steps.

- Pure static Astro + Starlight build (`npm run build` -> `./dist/`); no Node runtime or `.env` secrets.
- Sub-path `/docs/` depends on `base = '/docs/'` in `astro.config.mjs`, `remark-base-links.mjs`, and `src/starlightRouteData.ts` (must rebuild if `base` or `site` changes).
- Never run `rsync --delete` against `/usr/share/nginx/oriorion/` (shared with the main site under `new/`); only target `/usr/share/nginx/oriorion/docs/`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
