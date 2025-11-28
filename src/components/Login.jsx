import { useState } from 'react';

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    // Mock login: accept any non-empty credentials
    setError('');
    onLoginSuccess(email.trim());
  };

  return (
    <div
      style={{
        background: 'var(--card-bg)',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
        border: '1px solid var(--card-border)',
      }}
    >
      <h2 style={{ marginBottom: '12px', fontSize: '18px' }}>Login</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              marginBottom: '4px',
              color: 'var(--muted-text)',
            }}
          >
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@company.com"
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '8px',
              border: '1px solid var(--card-border)',
              background: 'var(--card-bg)',
              color: 'var(--text-color)',
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              marginBottom: '4px',
              color: 'var(--muted-text)',
            }}
          >
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter any password"
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '8px',
              border: '1px solid var(--card-border)',
              background: 'var(--card-bg)',
              color: 'var(--text-color)',
            }}
          />
        </div>

        {error && (
          <p
            style={{
              fontSize: '12px',
              color: '#ef4444',
              margin: 0,
            }}
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          style={{
            marginTop: '6px',
            padding: '10px',
            borderRadius: '999px',
            border: 'none',
            background: 'var(--button-active)',
            color: 'var(--button-active-text)',
            fontWeight: 600,
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Login
        </button>
      </form>

      <p
        style={{
          marginTop: '10px',
          fontSize: '12px',
          color: 'var(--muted-text)',
        }}
      >
        This is a demo login. You can use any email and password.
      </p>
    </div>
  );
}

export default Login;
