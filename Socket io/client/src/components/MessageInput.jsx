export default function MessageInput({ value, onChange, onSend }) {
  return (
    <form onSubmit={onSend} className="composer">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Type a message..."
        aria-label="Message"
      />
      <button type="submit" className="btn-send" disabled={!value.trim()}>
        Send
      </button>
    </form>
  );
}
