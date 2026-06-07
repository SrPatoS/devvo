FROM oven/bun:1.3.3 AS builder
WORKDIR /app

COPY . .

RUN bun install
RUN bun run build

FROM debian:stable-slim
WORKDIR /app

COPY --from=builder /app/build/api .

CMD ["./api"]
