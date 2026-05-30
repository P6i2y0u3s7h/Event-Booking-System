import React, { useState } from 'react';
import { X, User, Lock, Mail, ShieldAlert, Sparkles, ShieldCheck } from 'lucide-react';

export default function AuthPortal({ onClose, onLoginSuccess }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('user'); // 'user' | 'organizer' | 'admin'
  const [error, setError] = useState('');

  // Preset quick login credentials
  const presetUsers = [
    { username: 'monup', pass: 'monu123', name: 'Monu P.', role: 'user', desc: 'Standard Attendee (Book & Review)' },
    { username: 'alice', pass: 'alice123', name: 'Alice Organizer', role: 'organizer', desc: 'Event Organizer (Creator studio)' },
    { username: 'admin', pass: 'admin123', name: 'Super Admin', role: 'admin', desc: 'System Admin (Manage all & moderate reviews)' }
  ];

  const handlePresetClick = (pu) => {
    setUsername(pu.username);
    setPassword(pu.pass);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (isRegisterMode) {
      // Simulate Register
      const newUser = {
        id: 'USR-' + Math.floor(1000 + Math.random() * 9000),
        username: username.toLowerCase().trim(),
        name: fullName || username,
        role: role,
        email: email || `${username}@example.com`
      };
      onLoginSuccess(newUser);
      onClose();
    } else {
      // Check preset accounts
      const match = presetUsers.find(
        pu => pu.username === username.toLowerCase().trim() && pu.pass === password
      );

      if (match) {
        onLoginSuccess({
          id: 'USR-' + match.username,
          username: match.username,
          name: match.name,
          role: match.role,
          email: `${match.username}@vibepass.com`
        });
        onClose();
      } else {
        // Allow simulated access for non-preset users for sandbox testing
        onLoginSuccess({
          id: 'USR-sandbox',
          username: username.toLowerCase().trim(),
          name: username,
          role: 'user',
          email: `${username}@sandbox.com`
        });
        onClose();
      }
    }
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-card glass-panel-elevated animate-fade-in" onClick={(e) => e.stopPropagation()}>
        
        {/* HEADER */}
        <div className="auth-header">
          <div className="auth-brand">
            <div className="auth-logo-icon">🚀</div>
            <span className="auth-brand-text">VibePass <span className="auth-brand-light">ID</span></span>
          </div>
          <button onClick={onClose} className="auth-close-btn"><X size={20} /></button>
        </div>

        {/* PRESET HINT BAR */}
        {!isRegisterMode && (
          <div className="preset-accounts-box">
            <h4 className="preset-heading">
              <Sparkles size={13} />
              <span>Select Preseeded Test Accounts:</span>
            </h4>
            <div className="presets-row">
              {presetUsers.map((pu) => (
                <button
                  key={pu.username}
                  onClick={() => handlePresetClick(pu)}
                  className="preset-btn"
                  title={pu.desc}
                >
                  <span className={`preset-badge ${pu.role === 'admin' ? 'p-admin' : pu.role === 'organizer' ? 'p-org' : 'p-usr'}`}>
                    {pu.role.toUpperCase()}
                  </span>
                  <span>{pu.username}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TABS */}
        <div className="auth-tabs">
          <button
            onClick={() => { setIsRegisterMode(false); setError(''); }}
            className={`auth-tab-btn ${!isRegisterMode ? 'auth-tab-active' : ''}`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsRegisterMode(true); setError(''); }}
            className={`auth-tab-btn ${isRegisterMode ? 'auth-tab-active' : ''}`}
          >
            Create Account
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="auth-error-banner animate-fade-in">
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="auth-form">
          {isRegisterMode && (
            <div className="form-field">
              <label className="field-label">Full Name</label>
              <div className="input-wrap">
                <User size={16} className="input-icon" />
                <input
                  type="text"
                  placeholder="e.g. Monu P."
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="glass-input modal-input"
                />
              </div>
            </div>
          )}

          <div className="form-field">
            <label className="field-label">Username</label>
            <div className="input-wrap">
              <User size={16} className="input-icon" />
              <input
                type="text"
                required
                placeholder="e.g. monup"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="glass-input modal-input"
              />
            </div>
          </div>

          {isRegisterMode && (
            <div className="form-field">
              <label className="field-label">Email Address</label>
              <div className="input-wrap">
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  placeholder="e.g. monu@skillorbit.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input modal-input"
                />
              </div>
            </div>
          )}

          <div className="form-field">
            <label className="field-label">Password</label>
            <div className="input-wrap">
              <Lock size={16} className="input-icon" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input modal-input"
              />
            </div>
          </div>

          {/* ROLE SELECTOR FOR REGISTRATION */}
          {isRegisterMode && (
            <div className="form-field">
              <label className="field-label">Select Account Role</label>
              <div className="role-selector-grid">
                <button
                  type="button"
                  onClick={() => setRole('user')}
                  className={`role-select-card ${role === 'user' ? 'role-selected' : ''}`}
                >
                  <User size={18} />
                  <span>Attendee</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setRole('organizer')}
                  className={`role-select-card ${role === 'organizer' ? 'role-selected' : ''}`}
                >
                  <Sparkles size={18} />
                  <span>Organizer</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`role-select-card ${role === 'admin' ? 'role-selected' : ''}`}
                >
                  <ShieldCheck size={18} />
                  <span>Admin</span>
                </button>
              </div>
            </div>
          )}

          <button type="submit" className="btn-primary auth-submit-btn">
            <span>{isRegisterMode ? 'Register & Sign In' : 'Sign In Now'}</span>
          </button>
        </form>
      </div>

      <style>{`
        .auth-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(11, 13, 25, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 300;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .auth-card {
          width: 100%;
          max-width: 440px;
          background: rgba(20, 24, 46, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-lg);
          padding: 30px;
          box-shadow: var(--shadow-premium), var(--glow-violet);
        }

        .auth-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .auth-brand {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .auth-logo-icon {
          font-size: 1.4rem;
        }

        .auth-brand-text {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.25rem;
          color: white;
        }

        .auth-brand-light {
          color: hsl(var(--color-cyan));
        }

        .auth-close-btn {
          color: hsl(var(--text-muted));
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .auth-close-btn:hover {
          color: white;
        }

        /* PRESET PANEL */
        .preset-accounts-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 12px;
          border-radius: 12px;
          margin-bottom: 20px;
        }

        .preset-heading {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          color: hsl(var(--color-pink));
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 8px;
        }

        .presets-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .preset-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 6px;
          font-size: 0.8rem;
          color: hsl(var(--text-secondary));
          cursor: pointer;
          text-align: left;
          transition: var(--transition-smooth);
        }

        .preset-btn:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.15);
          color: white;
        }

        .preset-badge {
          font-size: 0.6rem;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .p-usr { background: rgba(6, 182, 212, 0.15); color: hsl(var(--color-cyan)); border: 1px solid hsl(var(--color-cyan) / 0.3); }
        .p-org { background: rgba(139, 92, 246, 0.15); color: hsl(var(--color-violet)); border: 1px solid hsl(var(--color-violet) / 0.3); }
        .p-admin { background: rgba(236, 72, 153, 0.15); color: hsl(var(--color-pink)); border: 1px solid hsl(var(--color-pink) / 0.3); }

        /* TABS */
        .auth-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 3px;
          border-radius: 8px;
          margin-bottom: 20px;
        }

        .auth-tab-btn {
          padding: 8px;
          font-weight: 600;
          font-size: 0.85rem;
          border-radius: 6px;
          color: hsl(var(--text-secondary));
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .auth-tab-btn:hover {
          color: white;
        }

        .auth-tab-active {
          color: white;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }

        /* ERRORS */
        .auth-error-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          font-weight: 600;
          border-radius: 8px;
          font-size: 0.8rem;
          margin-bottom: 16px;
        }

        /* FORM */
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .auth-submit-btn {
          width: 100%;
          justify-content: center;
          padding: 14px;
          margin-top: 10px;
        }

        /* ROLE SELECT GRID */
        .role-selector-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 4px;
        }

        .role-select-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 10px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.75rem;
          font-weight: 700;
          color: hsl(var(--text-secondary));
          transition: var(--transition-smooth);
        }

        .role-select-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.15);
        }

        .role-selected {
          border-color: hsl(var(--color-pink));
          color: white;
          background: linear-gradient(135deg, hsl(var(--color-pink) / 0.1), hsl(var(--color-violet) / 0.1));
          box-shadow: var(--glow-pink);
        }
      `}</style>
    </div>
  );
}
