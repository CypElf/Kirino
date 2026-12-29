FROM oven/bun:1.4-slim

# the XP cards are drawn with the Ubuntu font, which is in the non-free Debian repository
RUN sed -i 's/^Components: main$/Components: main non-free/' /etc/apt/sources.list.d/debian.sources \
    && apt-get update \
    && apt-get install -y --no-install-recommends fontconfig fonts-ubuntu \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY database.sql ./
COPY languages ./languages
COPY src ./src

RUN mkdir data && chown bun:bun data
ENV NODE_ENV=production DATABASE_PATH=/app/data/database.db API_HOST=0.0.0.0

USER bun
CMD ["bun", "src/index.ts"]
