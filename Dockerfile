# Multi-stage build: Vite build + lightweight static server

FROM node:18-alpine AS builder

# Build sırasında webhook URL'ini göm
ARG VITE_CHAT_WEBHOOK_URL
ENV VITE_CHAT_WEBHOOK_URL=${VITE_CHAT_WEBHOOK_URL}

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app

# dist klasörünü sunmak için hafif bir static server yeterli
RUN npm install -g serve

COPY --from=builder /app/dist ./dist

EXPOSE 4173

CMD ["serve", "-s", "dist", "-l", "4173"]
