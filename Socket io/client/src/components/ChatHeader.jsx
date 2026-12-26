export default function ChatHeader({ roomId, partner, onLeave }) {
  return (
    <header className="chat-header">
      <div>
        <h2>Room: {roomId}</h2>
        <p className="status">
          <span className={partner ? 'dot online' : 'dot waiting'} />
          {partner
            ? `${partner} is online (2/2)`
            : 'Waiting for 2nd person... (1/2)'}
        </p>
      </div>
      <button type="button" className="btn-leave" onClick={onLeave}>
        Leave
      </button>
    </header>
  );
}
