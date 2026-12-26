const formatTime = (iso) => {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function MessageBubble({ msg, currentUser }) {
  if (msg.system) {
    return <p className="system-msg">{msg.text}</p>;
  }

  const isMine = msg.sender === currentUser;

  return (
    <div className={isMine ? 'bubble mine' : 'bubble theirs'}>
      <div className="meta">
        <strong>{isMine ? 'You' : msg.sender}</strong>
        <span>{formatTime(msg.createdAt)}</span>
      </div>
      <p>{msg.text}</p>
    </div>
  );
}
