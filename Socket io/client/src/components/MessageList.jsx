import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';

export default function MessageList({ messages, currentUser, typingUser }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUser]);

  return (
    <div className="messages" aria-live="polite">
      {messages.length === 0 && (
        <p className="empty">No messages yet. Say hello!</p>
      )}

      {messages.map((msg) => (
        <MessageBubble
          key={msg.id || msg._id || `${msg.sender}-${msg.createdAt}`}
          msg={msg}
          currentUser={currentUser}
        />
      ))}

      {typingUser && <p className="typing">{typingUser} is typing...</p>}
      <div ref={endRef} />
    </div>
  );
}
