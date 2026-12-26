export default function JoinRoomCard({
  username,
  roomId,
  error,
  connected,
  onUsernameChange,
  onRoomIdChange,
  onJoin,
}) {
  return (
    <section className="join-card">
      <h1>2-Person Live Chat</h1>
      <p className="muted">
        Open this page in 2 browser tabs with the same Room ID to chat live.
      </p>

      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={onJoin} className="form">
        <label className="field">
          <span>Your Name</span>
          <input
            type="text"
            value={username}
            onChange={(e) => onUsernameChange(e.target.value)}
            placeholder="e.g. Meet or Rahul"
            required
          />
        </label>

        <label className="field">
          <span>Room ID</span>
          <input
            type="text"
            value={roomId}
            onChange={(e) => onRoomIdChange(e.target.value)}
            placeholder="room-1"
            required
          />
        </label>

        <button type="submit" className="btn" disabled={!connected}>
          {connected ? 'Join Chat' : 'Connecting to server...'}
        </button>
      </form>
    </section>
  );
}
