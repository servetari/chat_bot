const WEBHOOK_URL = import.meta.env.VITE_CHAT_WEBHOOK_URL;

// payload: { sessionId, message, history }
// options: { file?: File }
async function sendPrompt(payload, options = {}) {
  if (!WEBHOOK_URL) {
    throw new Error('VITE_CHAT_WEBHOOK_URL tanımlı değil. Lütfen .env dosyanızı kontrol edin.');
  }

  const { file } = options;

  let response;
  if (typeof File !== 'undefined' && file instanceof File) {
    // Multipart form-data for webhook endpoint expecting binary under `data`
    const form = new FormData();
    // Binary field MUST be named "data" to match $binary.data in your backend
    form.append('data', file, file.name);
    // Include structured fields alongside
    form.append('sessionId', payload.sessionId ?? '');
    form.append('message', payload.message ?? '');
    form.append('history', JSON.stringify(payload.history ?? []));

    response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      body: form,
    });
  } else {
    // JSON only (no file)
    response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Webhook servisinden geçersiz yanıt alındı.');
  }

  return response.json();
}

export { sendPrompt };
