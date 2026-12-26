export default function DashboardCard({ user, onLogout }) {
  return (
    <section className="card">
      <div className="avatar" aria-hidden="true">
        {user.name.charAt(0).toUpperCase()}
      </div>
      <h1>Welcome, {user.name}</h1>
      <p className="muted">{user.email}</p>
      <p className="badge">Authenticated with JWT</p>
      <button type="button" className="btn btn-secondary" onClick={onLogout}>
        Logout
      </button>
    </section>
  );
}
