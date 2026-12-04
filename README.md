# Poxta Trail

Static Astro web application for **Poxta Trail** (`https://poxtatrail.eus`), built with Astro 7, Tailwind CSS v4, and Leaflet.

> **EU**: Garapen eta VPS hedapen gida azkarra.\
> **ES**: Guía rápida de desarrollo y despliegue en VPS.\
> **EN**: Quick developer and VPS deployment guide.

---

## Development · Garapena · Desarrollo

Requires **Node.js 22.23.4 or newer** and the **pnpm** version in `package.json`.

```bash
# Install dependencies / Menpekotasunak instalatu / Instalar dependencias
pnpm install --frozen-lockfile

# Local dev server / Garapen zerbitzaria / Servidor local
pnpm dev

# Type-check & production build (`dist/`) / Ekoizpen eraikuntza / Build de producción
pnpm check
pnpm build

# Preview production build / Aurrebista / Vista previa local
pnpm preview
```

---

## GitHub checks and releases

CI checks the frozen pnpm install, scans dependencies for high and critical
advisories, runs `astro check`, and builds the site. It also lints the workflow,
builds the Nginx image, checks HTTP responses and scans the image. Dependabot
opens weekly PRs for pnpm dependencies, GitHub Actions, and Docker images.

The [default-branch ruleset](.github/rulesets/default-branch.json) requires
both GitHub Actions checks and an up-to-date pull request before merging. It
blocks force pushes and deletion. In a new repository, run CI before importing
the ruleset through **Settings → Rules → Rulesets**.

Each passing default-branch site build uploads `poxta-trail.tar.gz` and
`poxta-trail.sha256`. The archive contains the files to serve at the domain root.
The workflow can also send the same checked archive to the VPS after both jobs pass.

### Enable production deployment

1. Register `poxta-trail` as a `static` app with `dir` set to
   `/var/www/poxta-trail` in the VPS's `vps-ops` deployment configuration.
   Authorize a dedicated `ci` SSH key with the forced command
   `/usr/local/libexec/ci-dispatch poxta-trail` and `restrict`.
2. In GitHub's `production` environment, restrict deployments to the default
   branch. Set the `DEPLOY_SSH_KEY` and `VPS_HOST` environment secrets and the
   `VPS_KNOWN_HOSTS` environment variable. Use the verified server host key in
   OpenSSH `known_hosts` format for the same host as `VPS_HOST`.
3. Run **CI → Run workflow** on the default branch with production publishing
   selected. After a successful deployment, optionally set the repository
   variable `DEPLOY_TO_VPS` to `true` to publish on every passing default-branch
   push.

The raw design materials under `resources/` are local inputs for
`scripts/prepare-assets.py`. The generated assets under `public/` are kept in
Git and used by the build.

---

## Deploy Option A: Static `rsync` + Caddy (VPS)

1. **Build locally / Eraiki lokalean / Compilar en local:**

   ```bash
   pnpm build
   ```

2. **Upload `dist/` to the VPS / Igo `dist/` zerbitzarira / Subir `dist/` al VPS:**

   ```bash
   rsync -avz --delete dist/ user@your-vps:/var/www/poxta-trail/
   ```

3. **Configure Caddy / Konfiguratu Caddy / Configurar Caddy:**

   Copy [`deploy/Caddyfile`](deploy/Caddyfile) to `/etc/caddy/Caddyfile` (or import it from your main Caddyfile) and reload Caddy:

   ```bash
   sudo cp deploy/Caddyfile /etc/caddy/Caddyfile
   sudo caddy validate --config /etc/caddy/Caddyfile
   sudo systemctl reload caddy
   ```

   `deploy/Caddyfile` enables `zstd` + `gzip` compression, immutable 1-year caching for `/_astro/*`, `/brand/*`, `/sponsors/*`, `/media/*`, and `/track/*`, short revalidated caching for HTML, security headers, automatic HTTPS for `poxtatrail.eus`, and `/404.html` error handling.

---

## Deploy Option B: Docker + Nginx

Builds the static bundle with pnpm in a multi-stage Node.js 22 Alpine image and serves it via `nginx:alpine` on port `80` using [`deploy/nginx.conf`](deploy/nginx.conf).

```bash
# Build image / Irudia eraiki / Construir imagen
docker build -t poxta-trail .

# Run container / Edukiontzia abiarazi / Ejecutar contenedor
docker run -d --name poxta-trail --restart unless-stopped -p 80:80 poxta-trail
```

If running behind a reverse proxy (e.g., host Caddy or Nginx for TLS), bind to localhost instead:

```bash
docker run -d --name poxta-trail --restart unless-stopped -p 127.0.0.1:8080:80 poxta-trail
```

---

## Deployment Files · Hedapen Fitxategiak · Archivos de Despliegue

| File | Purpose |
| --- | --- |
| [`Dockerfile`](Dockerfile) | Multi-stage `node:22-alpine` build + `nginx:alpine` runtime |
| [`.dockerignore`](.dockerignore) | Excludes `node_modules`, `dist`, `.astro`, `resources`, `.git` |
| [`deploy/nginx.conf`](deploy/nginx.conf) | Static Nginx config with gzip, cache headers, security headers, 404 |
| [`deploy/Caddyfile`](deploy/Caddyfile) | Caddy config with `zstd`/`gzip`, cache headers, security headers, TLS |
