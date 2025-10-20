# Multi-stage build: önce build al, sonra nginx ile serve et

# Stage 1: Build
FROM node:18-alpine AS builder

# Build argument - n8n webhook URL'i
ARG VITE_N8N_CHAT_WEBHOOK_URL
ENV VITE_N8N_CHAT_WEBHOOK_URL=${VITE_N8N_CHAT_WEBHOOK_URL}

WORKDIR /app

# Package dosyalarını kopyala
COPY package*.json ./

# Bağımlılıkları yükle
RUN npm ci

# Tüm kaynak kodunu kopyala
COPY . .

# Production build al (environment variable build'a gömülür)
RUN npm run build

# Stage 2: Nginx ile serve et
FROM nginx:alpine

# Nginx konfigürasyonunu kopyala
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Build edilen dosyaları nginx'e kopyala
COPY --from=builder /app/dist /usr/share/nginx/html

# Port 80'i aç
EXPOSE 80

# Nginx'i başlat
CMD ["nginx", "-g", "daemon off;"]
