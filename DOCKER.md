# Docker ile Çalıştırma Kılavuzu

Bu proje, n8n backend ve React chatbot UI'ını Docker container'larında çalıştırmak için yapılandırılmıştır.

## 📋 Gereksinimler

- Docker (v20.10+)
- Docker Compose (v2.0+)

## 🚀 Hızlı Başlangıç

### 1. Docker Compose ile Tüm Sistemi Başlat

```bash
# Tüm servisleri build et ve başlat
docker-compose up -d --build
```

Bu komut şunları yapar:
- **n8n** container'ını başlatır (Port: 5678)
- **Chatbot UI** container'ını build edip başlatır (Port: 8080)
- İki container'ı aynı network'e bağlar
- n8n verisini persistent volume'de saklar

### 2. Servislere Erişim

- **n8n Arayüzü**: http://localhost:5678
- **Chatbot UI**: http://localhost:8080

### 3. n8n Workflow'u İçe Aktar

1. http://localhost:5678 adresine git
2. İlk açılışta kullanıcı oluştur
3. Sol menüden **Workflows** → **Import from File** seç
4. `workinlot-workflow-n8n.json` dosyasını yükle
5. Workflow'u **aktif** hale getir (sağ üstteki toggle)

### 4. Groq API Key Ekle

Workflow'daki AI Agent için Groq API key gerekiyor:

1. n8n'de **Credentials** bölümüne git
2. **Groq account** credential'ını düzenle
3. API key'ini ekle
4. Kaydet

## 🛠️ Kullanışlı Komutlar

```bash
# Logları görüntüle
docker-compose logs -f

# Sadece UI logları
docker-compose logs -f chatbot-ui

# Sadece n8n logları
docker-compose logs -f n8n

# Servisleri durdur
docker-compose down

# Servisleri durdur ve volume'leri de sil (tüm n8n verisi silinir!)
docker-compose down -v

# Servisleri yeniden başlat
docker-compose restart

# Sadece UI'ı yeniden build et
docker-compose up -d --build chatbot-ui
```

## 🔧 Yapılandırma

### Webhook URL Değiştirme

Eğer farklı bir webhook path kullanmak istersen:

1. `docker-compose.yml` dosyasını aç
2. `chatbot-ui` servisindeki `VITE_N8N_CHAT_WEBHOOK_URL` değerini değiştir
3. Yeniden build et: `docker-compose up -d --build chatbot-ui`

### Port Değiştirme

`docker-compose.yml` içinde port mapping'leri değiştirebilirsin:

```yaml
ports:
  - "8080:80"  # Sol taraf: dış port, sağ taraf: container içi port
```

### n8n Basic Auth Aktif Etme

`docker-compose.yml` içindeki n8n environment bölümünde:

```yaml
- N8N_BASIC_AUTH_ACTIVE=true
- N8N_BASIC_AUTH_USER=admin
- N8N_BASIC_AUTH_PASSWORD=güçlü_şifren
```

## 🐛 Sorun Giderme

### UI'dan n8n'e bağlanamıyor

1. Her iki container da çalışıyor mu kontrol et:
   ```bash
   docker ps
   ```

2. n8n health check durumunu kontrol et:
   ```bash
   docker-compose ps
   ```

3. Network bağlantısını test et:
   ```bash
   docker-compose exec chatbot-ui wget -O- http://n8n:5678/healthz
   ```

### Workflow aktif değil

- n8n arayüzünde workflow'un sağ üstteki toggle'ının **Active** konumda olduğundan emin ol

### CORS hatası

- `docker-compose.yml` içinde n8n'in `N8N_DEFAULT_CORS_ALLOWED_ORIGINS` ayarını kontrol et
- Tarayıcıdan erişiyorsan `http://localhost:8080` olmalı

### n8n verisi kayboldu

- `docker-compose down -v` komutu volume'leri siler
- Sadece `docker-compose down` kullan

## 📦 Production Deployment

Production için:

1. n8n Basic Auth'u **mutlaka aktif et**
2. Güçlü şifre kullan
3. HTTPS kullan (nginx/traefik reverse proxy)
4. Volume backup'larını düzenli al
5. Environment variable'ları `.env` dosyasına taşı

```bash
# .env dosyası örneği
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=çok_güçlü_şifre_123
GROQ_API_KEY=gsk_xxxxx
```

## 🔄 Güncelleme

n8n'i güncellemek için:

```bash
# En son image'ı indir
docker-compose pull n8n

# Servisleri yeniden başlat
docker-compose up -d
```

## 📝 Notlar

- **n8n verisi** `n8n_data` volume'ünde saklanır ve container silinse bile kaybolmaz
- **UI build sırasında** webhook URL'i kodun içine gömülür, runtime'da değiştirilemez
- **Container'lar arası iletişim** Docker network üzerinden gerçekleşir (`http://n8n:5678`)
- **Dışarıdan erişim** localhost portları üzerinden yapılır
