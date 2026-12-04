# Stage 1: Quasar SPA bauen
FROM node:22-alpine AS builder

WORKDIR /app

# Dependencies zuerst installieren (besseres Docker-Layer-Caching)
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Quellcode kopieren
COPY . .

# Backend-URL zur Build-Zeit setzen (Standard: gleiche Domain)
ARG QCLI_BASEURL=https://pw-manager.luxfade.de
ENV QCLI_BASEURL=$QCLI_BASEURL

RUN yarn build

# Stage 2: Statische Dateien über Nginx ausliefern
FROM nginx:alpine

# Eigene Nginx-Konfiguration einbinden
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Gebaute SPA kopieren
COPY --from=builder /app/dist/spa /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
