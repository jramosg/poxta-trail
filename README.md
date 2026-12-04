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
pnpm check
pnpm build
pnpm preview
```

| To update | Edit |
| --- | --- |
| Basque and Spanish race information | [`src/i18n/translations.ts`](src/i18n/translations.ts) |
| Route geometry and elevation data | [`src/data/track.json`](src/data/track.json) |
| Downloadable track | [`public/track/poxta-trail.gpx`](public/track/poxta-trail.gpx) |
| Site images, logos, and sponsor artwork | [`src/assets/`](src/assets/) |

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
  dependencies for high and critical vulnerabilities, runs `astro check`, and
  builds the static site.
- **Docker and workflow checks** lints the workflow, builds the Nginx image,
  checks the homepage, an optimized WebP, the GPX download, and the 404
  response, and scans the image with Trivy.

Dependabot opens weekly pull requests for pnpm dependencies, GitHub Actions,
and Docker base images. [Dependabot configuration](.github/dependabot.yml)

## Deploy to the VPS

Find `poxta-trail.tar.gz` and `poxta-trail.sha256` in the artifacts of a
passing site build on `main`. The archive contains the files to serve at the
site root. [CI runs](https://github.com/jramosg/poxta-trail/actions/workflows/ci.yml)

To deploy through GitHub Actions, configure the VPS and the GitHub `production`
environment once.

1. Register `poxta-trail` as a `static` app in the VPS's `vps-ops` deployment
   configuration, with `dir` set to `/var/www/poxta-trail`.
2. Give the `ci` user a dedicated SSH key with `restrict` and the forced command
   `/usr/local/libexec/ci-dispatch poxta-trail`.
3. Set the `DEPLOY_SSH_KEY` and `VPS_HOST` secrets in the GitHub `production`
   environment. Set `VPS_KNOWN_HOSTS` in the same environment to the verified
   OpenSSH `known_hosts` entry for `VPS_HOST`. The environment accepts deployments
   from `main`.
4. Open **Actions → CI → Run workflow**, select `main`, and enable **Publish to
   production after CI passes**. To deploy after each passing push to `main`,
   set the repository variable `DEPLOY_TO_VPS` to `true`.

### Publish with rsync and Caddy

```sh
pnpm build
rsync -avz --delete dist/ user@your-vps:/var/www/poxta-trail/
```

Import the site's Caddyfile into the VPS configuration. Validate the full
configuration with `caddy validate` before reloading Caddy. [Caddyfile](deploy/Caddyfile)

### Serve with Docker and Nginx

```sh
docker build -t poxta-trail .
bash scripts/smoke-docker.sh poxta-trail
docker run -d --name poxta-trail --restart unless-stopped -p 127.0.0.1:8080:80 poxta-trail
```

Point the host reverse proxy to `127.0.0.1:8080`. [Nginx configuration](deploy/nginx.conf)
