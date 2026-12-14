# syntax=docker/dockerfile:1

FROM node:22.24.0-alpine@sha256:2dcba0c1231f6aeb65339ab6c76a46f4c1e5f697de5a48243abdcbf50edbc498 AS builder
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# hadolint ignore=DL3016
RUN npm install --global "$(node -p 'require("./package.json").packageManager')" \
    && pnpm install --frozen-lockfile

COPY astro.config.mjs tsconfig.json ./
COPY src ./src
COPY public ./public
ENV ASTRO_TELEMETRY_DISABLED=1
RUN pnpm build

FROM scratch AS static
COPY --from=builder /app/dist/ /

FROM nginx:alpine@sha256:7fc0fb4af7bf006aeb31aea88069976060f8f0a0a86b667126742cc17f4e31ae AS runtime

RUN apk upgrade --no-cache
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/nginx-static.inc /etc/nginx/poxta-trail-static.inc
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
