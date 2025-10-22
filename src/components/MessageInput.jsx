import { useState } from 'react';
import PropTypes from 'prop-types';

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '';
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

function MessageInput({ onSubmit, disabled = false }) {
  const [value, setValue] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed && !file) return;
    onSubmit(file ? { content: trimmed, file } : trimmed);
    setValue('');
    setFile(null);
    event.currentTarget.reset?.();
  };

  const handleRemoveFile = () => {
    setFile(null);
    const fileInput = document.getElementById('file-input');
    if (fileInput) fileInput.value = '';
  };

  return (
    <form className="message-form" onSubmit={handleSubmit}>
      <label htmlFor="chat-input" className="sr-only">Mesajınızı yazın</label>
      <input
        id="chat-input"
        name="message"
        type="text"
        autoComplete="off"
        placeholder="Mesajınızı yazın veya dosya ekleyin"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        disabled={disabled}
      />

      <input
        id="file-input"
        name="data"
        type="file"
        accept=".pdf,.txt,application/pdf,text/plain"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        disabled={disabled}
        aria-label="Dosya ekle (PDF veya TXT)"
        style={{ display: 'none' }}
      />
      <label htmlFor="file-input" className="file-select-button">
        Dosya Seç
      </label>

      {file ? (
        <>
          <span aria-live="polite" className="file-preview">
            {file.name} ({formatBytes(file.size)})
          </span>
          <button
            type="button"
            className="remove-file"
            onClick={handleRemoveFile}
            disabled={disabled}
          >
            Kaldır
          </button>
        </>
      ) : null}

      <button type="submit" disabled={disabled || (!value.trim() && !file)}>
        Gönder
      </button>
    </form>
  );
}

MessageInput.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

export default MessageInput;

