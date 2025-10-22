import PropTypes from 'prop-types';
import MarkdownMessage from './MarkdownMessage.jsx';

function ChatBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`chat-bubble ${isUser ? 'user' : 'bot'}`}>
      <span className="chat-author" aria-hidden>
        {isUser ? 'You' : 'AI'}
      </span>
      <MarkdownMessage className="chat-content" content={message.content} />
      {Array.isArray(message.attachments) && message.attachments.length > 0 ? (
        <div className="chat-attachments">
          {message.attachments.map((f, idx) => (
            <div className="chat-attachment" key={`att-${idx}`}>
              <span className="name" title={f.name}>{f.name}</span>
              {typeof f.size === 'number' ? (
                <span className="meta">{Math.round(f.size / 1024)} KB</span>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
      {message.timestamp ? (
        <time dateTime={message.timestamp.toISOString()} className="chat-timestamp">
          {message.timestamp.toLocaleTimeString('tr-TR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </time>
      ) : null}
    </div>
  );
}

ChatBubble.propTypes = {
  message: PropTypes.shape({
    id: PropTypes.string.isRequired,
    role: PropTypes.oneOf(['user', 'assistant']).isRequired,
    content: PropTypes.string.isRequired,
    timestamp: PropTypes.instanceOf(Date),
    attachments: PropTypes.arrayOf(
      PropTypes.shape({ name: PropTypes.string, size: PropTypes.number, type: PropTypes.string }),
    ),
  }).isRequired,
};

export default ChatBubble;

