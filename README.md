# Poxta Trail

[![CI](https://github.com/jramosg/poxta-trail/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/jramosg/poxta-trail/actions/workflows/ci.yml)

Poxta Trail is a mountain race in Urnieta, Gipuzkoa. The website has a course
map with an elevation profile, the GPX track, race rules, and registration
links. Runners can browse in Basque or Spanish. [Race website](https://poxtatrail.eus)

The site uses Astro 7, Tailwind CSS 4, and Leaflet. Astro builds the site into
`dist/` for a static web server.

## Run locally

Use Node.js 22.23.4 or newer and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm format
pnpm check
pnpm build
pnpm preview
```

| To update                               | Edit                                                           |
| --------------------------------------- | -------------------------------------------------------------- |
| Basque and Spanish race information     | [`src/i18n/translations.ts`](src/i18n/translations.ts)         |
| Route geometry and elevation data       | [`src/data/track.json`](src/data/track.json)                   |
| Downloadable track                      | [`public/track/poxta-trail.gpx`](public/track/poxta-trail.gpx) |
| Site images, logos, and sponsor artwork | [`src/assets/`](src/assets/)                                   |

Astro generates responsive WebP files from the images imported from
`src/assets/`. The social preview lives at `public/media/og-image.jpg` to
keep its URL stable.

Keep original design files in `resources/diseinuak/`. To regenerate the
assets, use Python 3 with Pillow and `cwebp` and pass the source GPX and
Wikiloc image.

```sh
python3 scripts/prepare-assets.py --gpx path/to/route.gpx --wikiloc-image path/to/map.jpg
```

## Pull requests and CI

Open a pull request against `main` and resolve review threads before merging.
GitHub requires both checks to pass on a branch up to date with `main`.
The ruleset also blocks force pushes and deletion. [Branch ruleset](.github/rulesets/default-branch.json)

- **Site checks and build** installs from the frozen lockfile, audits npm
  dependencies for high and critical vulnerabilities, checks Prettier
  formatting, runs `astro check` for types and builds the site.
- **Docker and workflow checks** lints the workflows, shell scripts, Dockerfile
  and Python scripts, builds Astro in Docker, validates the static
  export, exercises the homepage, a responsive WebP, the GPX download, and the
  404 response in a local Nginx container, and scans the image with Trivy.

Dependabot opens weekly pull requests for pnpm dependencies, GitHub Actions,
and Docker base images. [Dependabot configuration](.github/dependabot.yml)

## Deploy to the VPS

Merging to protected `main` deploys automatically. You can also run
**Actions → CI → Run workflow** on `main` to redeploy. Pull requests never
deploy. After CI passes and the `production` environment allows the
job to proceed, it sends the checked static archive over SSH. The VPS's main
Nginx serves the files directly.

See the [VPS setup and rollback runbook](deploy/README.md).
