const WEBHOOK_URL = import.meta.env.VITE_N8N_CHAT_WEBHOOK_URL;

// payload: { sessionId, message, history }
// options: { file?: File }
async function sendPrompt(payload, options = {}) {
  if (!WEBHOOK_URL) {
    throw new Error('VITE_N8N_CHAT_WEBHOOK_URL tanımlı değil. Lütfen .env dosyanızı kontrol edin.');
  }

  const { file } = options;

  let response;
  if (typeof File !== 'undefined' && file instanceof File) {
    // Multipart form-data for n8n Webhook with binary under $binary.data
    const form = new FormData();
    // Binary field MUST be named "data" to match $binary.data in your Switch node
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
    throw new Error(message || 'n8n servisinden geçersiz yanıt alındı.');
  }

  return response.json();
}

export { sendPrompt };

