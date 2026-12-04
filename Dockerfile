# Stage 1: Quasar SPA bauen
FROM node:22-alpine AS builder

WORKDIR /app

COPY . .

RUN --mount=type=cache,target=/usr/local/share/.cache/yarn \
    yarn install --frozen-lockfile

ARG QCLI_BASEURL=https://pw-manager.luxfade.de
ENV QCLI_BASEURL=$QCLI_BASEURL

RUN yarn build

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist/spa /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
