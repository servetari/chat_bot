# Chatbot UI + ngrok

Bu repo, yalnızca React/Vite tabanlı chatbot arayüzünü barındırır ve uygulamayı ngrok üzerinden İnternet'e açar. Arayüz tüm mesajları `VITE_CHAT_WEBHOOK_URL` değişkeniyle tanımlanan harici webhook adresine POST eder; artık n8n veya Nginx container'ı bulunmaz.

## Gereksinimler

- Docker 20.10+
- Docker Compose v2
- Git

## Hızlı Başlangıç

```bash
git clone https://github.com/metamfetemin/workinlot-chat.git
cd workinlot-chat
cp .env.example .env              # ortam değişkenlerini doldur
docker-compose up -d --build
```

Komut iki servisi ayağa kaldırır:
- `chatbot-ui`: Vite development server (`http://localhost:5173`)
- `ngrok`: UI servisini `NGROK_AUTHTOKEN` (ve ayarlıysa `NGROK_DOMAIN`) kullanarak dışarı açar

Rezerve alan adın yoksa `docker-compose.yml` içindeki `--domain=${NGROK_DOMAIN}` satırını silerek ngrok'un rastgele bir alan adı üretmesine izin verebilirsin.

## Ortam Değişkenleri

`.env` dosyasında aşağıdaki alanlar yer almalıdır:

```
CHAT_WEBHOOK_URL=https://example.ngrok-free.dev/webhook-test/your-id
VITE_CHAT_WEBHOOK_URL=https://example.ngrok-free.dev/webhook-test/your-id
NGROK_AUTHTOKEN=ngrok-auth-token
NGROK_DOMAIN=example.ngrok-free.dev   # opsiyonel
```

Vite yalnızca `VITE_` prefix'li değişkenleri build aşamasında okur. Geliştirme sırasında `npm run dev` çalıştıracaksan her iki değişkeni de aynı URL ile doldurduğundan emin ol.

## Proje Yapısı

```
.
├── src/                      # React kaynak kodları
│   ├── components/           # UI bileşenleri
│   ├── hooks/                # paylaşılan custom hook'lar
│   ├── services/             # webhook servis çağrıları
│   └── styles.css
├── docker-compose.yml        # UI + ngrok servisleri
├── Dockerfile.dev            # sıcak yenilemeli geliştirme container'ı
├── Dockerfile                # production build + static server
├── AGENTS.md / DOCKER.md     # katkı ve Docker rehberi
└── .env.example              # örnek ortam değişkenleri
```

## Kullanışlı Komutlar

```bash
# Container'ları başlat / güncelle
docker-compose up -d --build

# Logları takip et
docker-compose logs -f chatbot-ui
docker-compose logs -f ngrok

# Container'ları durdur
docker-compose down
```

## Manuel Doğrulama Adımları

1. `docker-compose ps` çıktısında hem `chatbot-ui` hem `ngrok` servislerinin çalıştığını kontrol et.
2. `http://localhost:5173` üzerinden UI'ya eriş.
3. `docker-compose logs -f ngrok` ile tünel açıldığını doğrula.
4. UI üzerinden mesaj göndererek `CHAT_WEBHOOK_URL` adresine başarılı POST isteği gittiğini webhook tarafında gözle.
