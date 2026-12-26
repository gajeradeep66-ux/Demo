export default function AlertMessage({ type, text }) {
  if (!text) return null;

  return (
    <p className={`alert ${type}`} role="alert">
      {text}
    </p>
  );
}
