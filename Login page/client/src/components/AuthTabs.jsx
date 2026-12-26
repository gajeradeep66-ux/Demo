export default function AuthTabs({ mode, onSwitch }) {
  return (
    <div className="tabs" role="tablist" aria-label="Authentication mode">
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'login'}
        className={mode === 'login' ? 'tab active' : 'tab'}
        onClick={() => onSwitch('login')}
      >
        Login
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'register'}
        className={mode === 'register' ? 'tab active' : 'tab'}
        onClick={() => onSwitch('register')}
      >
        Register
      </button>
    </div>
  );
}
