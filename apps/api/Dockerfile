FROM oven/bun:1.3.3 AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install

COPY . .
COPY .env.prod .env.prod
RUN bun run build

FROM debian:stable-slim
WORKDIR /app

COPY --from=builder /app/build/api .

EXPOSE 3000
CMD ["./api"]
