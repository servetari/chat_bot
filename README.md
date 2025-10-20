# n8n Chatbot UI - Kurulum Rehberi

Bu proje, n8n workflow engine ile entegre çalışan modern bir React chatbot arayüzüdür. Kullanıcılar mesaj gönderebilir, dosya yükleyebilir ve AI destekli yanıtlar alabilir.

## Gereksinimler

Projeyi çalıştırmak için aşağıdaki araçların sisteminizde kurulu olması gerekir:

- Docker (v20.10 veya üstü)
- Docker Compose (v2.0 veya üstü)
- Git

## Hızlı Kurulum

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/metamfetemin/workinlot-chat.git
cd workinlot-chat
```

### 2. Docker Container'larını Başlatın

```bash
docker-compose up -d --build
```

Bu komut otomatik olarak:
- n8n backend servisini başlatır (Port 5678)
- React UI'yi başlatır (Port 5173)
- Workflow'u otomatik import eder
- İki servisi aynı network'te birbirine bağlar

### 3. n8n'i Yapılandırın

#### 3.1. n8n Arayüzüne Giriş

Tarayıcınızda http://localhost:5678 adresine gidin.

İlk kez açıyorsanız:
- Kullanıcı adı ve şifre belirleyin
- E-posta adresinizi girin
- Kurulum tamamlandıktan sonra giriş yapın

#### 3.2. Groq API Key Ekleyin

1. Sol menüden **Credentials** sekmesine gidin
2. **Add Credential** butonuna tıklayın
3. "Groq" araması yapın ve **Groq API** credential'ını seçin
4. API Key alanına Groq API key'inizi girin (Groq API key almak için: https://console.groq.com/keys)
5. Credential'a bir isim verin (örn: "Groq account")
6. **Save** butonuna tıklayın

#### 3.3. Workflow'u Kontrol Edin

1. Sol menüden **Workflows** sekmesine gidin
2. "My workflow" adlı workflow otomatik import edilmiş olmalı
3. Workflow'a tıklayın ve açın
4. Sağ üstteki toggle'ı kontrol edin - **Active** konumda olmalı
5. Eğer aktif değilse, toggle'a tıklayarak aktif hale getirin

### 4. Uygulamayı Test Edin

Tarayıcınızda http://localhost:5173 adresine gidin.

Chatbot arayüzü açılacaktır. Artık:
- Mesaj gönderebilirsiniz
- TXT veya PDF dosya yükleyebilirsiniz
- AI destekli yanıtlar alabilirsiniz

## Proje Yapısı

```
.
├── src/                      # React kaynak kodları
│   ├── components/           # UI bileşenleri
│   ├── hooks/                # Custom React hooks
│   ├── services/             # API servisleri
│   └── styles.css            # Stil dosyası
├── my-new-workflow.json      # n8n workflow tanımı
├── docker-compose.yml        # Docker servis yapılandırması
├── Dockerfile.dev            # Development container tanımı
├── Dockerfile                # Production container tanımı (nginx)
└── .env.example              # Örnek environment değişkenleri
```

## Servis Portları

| Servis | Port | URL | Açıklama |
|--------|------|-----|----------|
| n8n | 5678 | http://localhost:5678 | n8n workflow editörü |
| UI (Dev) | 5173 | http://localhost:5173 | React development server |

## Workflow API

### Webhook Endpoint

```
POST http://localhost:5678/webhook/097c1278-9617-4b00-88b8-94dda5e9c3af
```

### Request Format

```json
{
  "sessionId": "unique-session-id",
  "message": "Kullanıcı mesajı",
  "history": [
    { "role": "assistant", "content": "Merhaba!" },
    { "role": "user", "content": "Selam" }
  ]
}
```

### Response Format

```json
{
  "reply": "AI yanıtı"
}
```

### Dosya Yükleme

UI, dosya yükleme destekler. Desteklenen formatlar:
- PDF
- TXT

Dosya içeriği otomatik olarak extract edilir ve AI'ya "Dosya İçeriği:" prefix'i ile gönderilir.

## Kullanışlı Komutlar

### Container Yönetimi

```bash
# Container'ları başlat
docker-compose up -d

# Container'ları durdur
docker-compose down

# Log'ları görüntüle
docker-compose logs -f

# Sadece UI log'ları
docker-compose logs -f chatbot-ui

# Sadece n8n log'ları
docker-compose logs -f n8n

# Container'ları yeniden başlat
docker-compose restart

# Değişiklikleri rebuild et
docker-compose up -d --build
```

## Sorun Giderme

### Container'lar Başlamıyor

```bash
# Tüm container'ları temizle
docker-compose down -v

# Portları kontrol et
lsof -ti:5678 | xargs kill -9
lsof -ti:5173 | xargs kill -9

# Tekrar başlat
docker-compose up -d --build
```

### n8n Workflow Aktif Değil

1. http://localhost:5678 adresine gidin
2. Workflows sekmesinden "My workflow" açın
3. Sağ üstteki toggle'ı Active konuma getirin

### UI'dan n8n'e Bağlanamıyor

1. n8n container'ının çalıştığından emin olun:
   ```bash
   docker ps | grep n8n
   ```

2. Webhook URL'ini kontrol edin:
   - Tarayıcıdan erişim için: `http://localhost:5678/webhook/...`

3. CORS ayarlarını kontrol edin (docker-compose.yml içinde `N8N_DEFAULT_CORS_ALLOWED_ORIGINS` ayarlanmış olmalı)

### Dosya Yükleme Çalışmıyor

1. n8n workflow'unda "Extract from File" node'larının doğru yapılandırıldığından emin olun
2. "Edit Fields1" node'unda `$json.data` field'ının kullanıldığını kontrol edin
3. n8n log'larını kontrol edin:
   ```bash
   docker logs n8n --tail 50
   ```

## Data Persistence

n8n verisi (workflow'lar, credentials, ayarlar) Docker volume'ünde saklanır.

Volume silinmediği sürece veriler korunur:

```bash
# Veriyi silmeden container'ları durdur
docker-compose down

# Veriyi de sil (dikkatli kullanın!)
docker-compose down -v
```

## Lisans

Bu proje eğitim amaçlı örnek bir uygulamadır; dilediğiniz gibi kopyalayıp özelleştirebilirsiniz.
