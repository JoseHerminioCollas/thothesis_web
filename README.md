# thothesis_web

The THOTHESIS website, https://thothesis.xyz. Built with Next.js, React and TypeScript, and published as static files on GitHub Pages.

## Run it

Needs Node.js 26 (`nvm use` picks it up from `.nvmrc`).

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Check it

```
npm run lint
npm test
npm run build
npm run typecheck
```

`npm run build` writes the finished site to `out/`. `npm run preview` serves that folder at http://localhost:4173 (needs Python 3).

## Publish it

1. Push to your fork. The checks above run there, on every branch, and nothing is published.
2. When they pass, push to `main` here, or open a pull request. The checks run again, and the site is published from `main` only if they pass.

- GitHub Pages must be set to publish from **GitHub Actions** (Settings > Pages > Source), not from a branch.
- The site is static: features that need a server fail the build.
- Keep `public/CNAME`, which names the site's domain.
- Never commit keys or other secrets. `.env` files are ignored.

## Add a page

Make `app/<name>/page.tsx`, and add the page to `footerLinks` in `components/SiteFooter.tsx`.
