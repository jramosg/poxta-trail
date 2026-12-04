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
