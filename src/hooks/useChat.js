import { useCallback, useMemo, useState } from 'react';
import { sendPrompt } from '../services/chatService.js';

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

function createMessage(role, content, attachments = undefined) {
  return {
    id: `${role}-${createId()}`,
    role,
    content,
    timestamp: new Date(),
    attachments,
  };
}

// sessionId parametresi mevcut
function useChat(sessionId) {
  const [messages, setMessages] = useState([
    createMessage(
      'assistant',
      'Merhaba! Ben Proje Asistanıyım. En iyi yanıtları verebilmem için girişiminiz/şirketiniz veya kendinizle ilgili açıklayıcı bir belge varsa lütfen yükleyin (PDF veya TXT: şirket profili, pitch deck, ürün/servis dokümanı vb.). İsterseniz doğrudan soru yolu ile de ilerleyebiliriz.',
    ),
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastPayload, setLastPayload] = useState(null);

  const executePrompt = useCallback(async (payload, options = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await sendPrompt(payload, options);
      const replyText = response.reply ?? response.message ?? 'Yanıt alınamadı.';
      const assistantMessage = createMessage('assistant', replyText);
      setMessages((prev) => [...prev, assistantMessage]);
      return response;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const sendMessage = useCallback(
    async (input) => {
      const hasFile = input && typeof input === 'object' && input.file instanceof File;
      const content = typeof input === 'string' ? input : (input?.content || '');
      const file = hasFile ? input.file : undefined;

      const attachments = file
        ? [{ name: file.name, size: file.size, type: file.type }]
        : undefined;
      const displayContent = content || (file ? `Dosya gönderildi: ${file.name}` : '');
      const userMessage = createMessage('user', displayContent, attachments);

      setMessages((prevMessages) => {
        const nextHistory = prevMessages
          .concat(userMessage)
          .map(({ role, content: c }) => ({ role, content: c }));

        const payload = { sessionId, message: content, history: nextHistory };
        setLastPayload(payload);

        executePrompt(payload, { file }).catch(console.error);

        return [...prevMessages, userMessage];
      });
    },
    [executePrompt, sessionId],
  );

  const retry = useCallback(async () => {
    if (!lastPayload) return;
    try {
      await executePrompt(lastPayload);
    } catch (err) {
      console.error(err);
    }
  }, [executePrompt, lastPayload]);

  return useMemo(
    () => ({ messages, isLoading, error, sendMessage, retry }),
    [error, isLoading, messages, retry, sendMessage],
  );
}

export default useChat;

