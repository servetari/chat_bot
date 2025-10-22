# Docker ile Çalıştırma Kılavuzu

Bu repo artık yalnızca chatbot UI'sini ve onu ngrok tüneline bağlayan yardımcı container'ı içerir. Aşağıdaki adımlar UI'yı hızlıca ayağa kaldırmanızı sağlar.

## Gereksinimler

- Docker 20.10+
- Docker Compose v2

## Hızlı Başlangıç

```bash
docker-compose up -d --build
```

Komut şu iki servisi başlatır:
- **chatbot-ui** – Vite development server (port 5173)
- **ngrok** – `chatbot-ui` servisini `NGROK_AUTHTOKEN` ve varsa `NGROK_DOMAIN` bilgileriyle dışarı açar

ngrok için rezerve alan adın yoksa `docker-compose.yml` içindeki `--domain=${NGROK_DOMAIN}` satırını silmeyi unutma; aksi halde ngrok boş domain parametresi nedeniyle hata verir.

## Ortam Değişkenleri

`docker-compose` `.env` dosyasındaki değerleri kullanır:

- `CHAT_WEBHOOK_URL` – UI'nın POST atacağı webhook (zorunlu)
- `VITE_CHAT_WEBHOOK_URL` – Vite tarafından build sırasında okunur (zorunlu; genellikle üstteki ile aynı)
- `NGROK_AUTHTOKEN` – ngrok hesabından aldığın token (zorunlu)
- `NGROK_DOMAIN` – rezerve alan adın (opsiyonel)

## Yaygın Komutlar

```bash
# Logları takip et
docker-compose logs -f chatbot-ui
docker-compose logs -f ngrok

# Servisleri durdur
docker-compose down

# Servisleri temizle (volume yok)
docker-compose down -v
```

## Manuel Test Akışı

1. `docker-compose ps` ile her iki servisin de `Up` durumda olduğunu doğrula.
2. `http://localhost:5173` üzerinden UI'ya eriş.
3. `docker-compose logs -f ngrok` komutu ile tünel adresini takip et.
4. UI üzerinden mesaj gönderip webhook tarafında POST isteklerinin ulaştığını teyit et.
