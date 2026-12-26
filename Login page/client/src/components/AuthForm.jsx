export default function AuthForm({ mode, form, submitting, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="form">
      {mode === 'register' && (
        <label className="field">
          <span>Full Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="John Doe"
            autoComplete="name"
            required
          />
        </label>
      )}

      <label className="field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </label>

      <label className="field">
        <span>Password</span>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={onChange}
          placeholder="Minimum 6 characters"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          minLength={6}
          required
        />
      </label>

      <button type="submit" className="btn" disabled={submitting}>
        {submitting
          ? 'Please wait...'
          : mode === 'login'
            ? 'Login'
            : 'Create Account'}
      </button>
    </form>
  );
}
