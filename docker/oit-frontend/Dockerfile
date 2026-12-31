# The web page OIT runs: upstream's code, OIT's name and look. Same idea as
# docker/dinum-frontend: everything is added on top, no upstream file changes.
FROM --platform=$BUILDPLATFORM node:22.23.4-alpine AS meet-builder

RUN apk upgrade --no-cache ca-certificates

WORKDIR /home/frontend/

COPY ./src/frontend/package.json ./package.json
COPY ./src/frontend/package-lock.json ./package-lock.json

RUN npm ci

COPY .dockerignore ./.dockerignore
COPY ./src/frontend/ .

ENV VITE_APP_TITLE="Visio OIT"

RUN npm run build

# A file here replaces upstream's one at the same path. custom.css needs
# FRONTEND_CUSTOM_CSS_URL=/custom.css on the backend.
COPY ./docker/oit-frontend/brand/ ./dist/

# ---- Front-end image ----
FROM nginx/nginx-unprivileged:1.31.11-alpine3.24 AS frontend-production

USER root
RUN apk upgrade --no-cache && \
    apk del curl && \
    rm -f /usr/share/nginx/html/50x.html

ARG DOCKER_USER=101:101
USER ${DOCKER_USER}

COPY --from=meet-builder \
    /home/frontend/dist \
    /usr/share/nginx/html

COPY ./src/frontend/default.conf /etc/nginx/conf.d
COPY ./docker/files/usr/local/bin/entrypoint /usr/local/bin/entrypoint

ENTRYPOINT [ "/usr/local/bin/entrypoint" ]

CMD ["nginx", "-g", "daemon off;"]
