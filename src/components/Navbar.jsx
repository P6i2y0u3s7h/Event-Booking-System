import React, { useState, useEffect } from 'react';
import { Compass, Ticket, PlusCircle, Heart, Bell, User, LogOut, CheckCircle2, AlertTriangle, Info, Trash2, Shield } from 'lucide-react';

export default function Navbar({
  activeView,
  onViewChange,
  savedCount,
  bookingsCount,
  currentUser,
  onAuthClick,
  onLogout,
  notifications = [],
  onMarkNotificationsRead,
  onClearNotifications
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const unreadNotifications = notifications.filter(n => !n.read);
  const unreadCount = unreadNotifications.length;

  const handleNavClick = (viewId) => {
    onViewChange(viewId);
    setMobileMenuOpen(false);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={16} className="notif-icon-success" />;
      case 'warning':
        return <AlertTriangle size={16} className="notif-icon-warning" />;
      default:
        return <Info size={16} className="notif-icon-info" />;
    }
  };

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case 'admin': return 'role-badge-admin';
      case 'organizer': return 'role-badge-org';
      default: return 'role-badge-user';
    }
  };

  return (
    <nav className={`fixed-navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* LOGO */}
        <div className="navbar-logo" onClick={() => handleNavClick('home')}>
          <div className="logo-icon-wrapper">
            <Ticket className="logo-icon" />
          </div>
          <span className="logo-text">Vibe<span className="logo-highlight">Pass</span></span>
        </div>

        {/* DESKTOP NAV LINKS (Role Gated) */}
        <div className="navbar-menu">
          <button
            onClick={() => handleNavClick('home')}
            className={`nav-btn ${activeView === 'home' ? 'nav-btn-active' : ''}`}
          >
            <Compass size={18} />
            <span>Explore</span>
          </button>
          
          <button
            onClick={() => handleNavClick('dashboard')}
            className={`nav-btn ${activeView === 'dashboard' ? 'nav-btn-active' : ''}`}
          >
            <Ticket size={18} />
            <span>My Tickets</span>
            {bookingsCount > 0 && (
              <span className="nav-badge animate-scale">{bookingsCount}</span>
            )}
          </button>

          {/* Role Gate: Only organizers or admins can see Creator Studio */}
          {currentUser && (currentUser.role === 'organizer' || currentUser.role === 'admin') && (
            <button
              onClick={() => handleNavClick('creator')}
              className={`nav-btn ${activeView === 'creator' ? 'nav-btn-active' : ''}`}
            >
              <PlusCircle size={18} />
              <span>Creator Studio</span>
            </button>
          )}
        </div>

        {/* RIGHT ACTIONS */}
        <div className="navbar-actions">
          
          {/* FAVORITES */}
          {savedCount > 0 && (
            <button className="navbar-indicator-btn border-pink-glow" onClick={() => handleNavClick('dashboard')} title="View Saved Events">
              <Heart size={18} className="navbar-action-pink" />
              <span className="action-bubble bg-pink">{savedCount}</span>
            </button>
          )}

          {/* NOTIFICATION CENTER */}
          {currentUser && (
            <div className="notification-bell-container">
              <button
                onClick={() => { setShowNotifications(!showNotifications); }}
                className={`navbar-indicator-btn ${unreadCount > 0 ? 'border-cyan-glow' : ''}`}
                title="Notifications"
              >
                <Bell size={18} className={unreadCount > 0 ? 'navbar-action-cyan animate-bell' : ''} />
                {unreadCount > 0 && (
                  <span className="action-bubble bg-cyan">{unreadCount}</span>
                )}
              </button>

              {/* DROPDOWN */}
              {showNotifications && (
                <div className="notifications-dropdown glass-panel-elevated animate-fade-in">
                  <div className="dropdown-header">
                    <h4>Notifications</h4>
                    <div className="header-actions">
                      {unreadCount > 0 && (
                        <button onClick={onMarkNotificationsRead} className="action-txt-btn">Mark read</button>
                      )}
                      {notifications.length > 0 && (
                        <button onClick={onClearNotifications} className="action-txt-btn red-hover">Clear</button>
                      )}
                    </div>
                  </div>

                  <div className="dropdown-list">
                    {notifications.length === 0 ? (
                      <div className="notif-empty-state">
                        <span>🪐</span>
                        <p>You are fully caught up!</p>
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className={`notif-item ${notif.read ? 'notif-read' : 'notif-unread'}`}>
                          {getNotificationIcon(notif.type)}
                          <div className="notif-details">
                            <p className="notif-text">{notif.text}</p>
                            <span className="notif-time">
                              {new Date(notif.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          {!notif.read && <span className="unread-pulse-dot"></span>}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* USER PROFILE SECTION */}
          {currentUser ? (
            <div className="user-profile-cockpit">
              <div className="profile-bubble-grad">
                {currentUser.name ? currentUser.name.split(' ').map(n=>n[0]).join('') : 'U'}
              </div>
              <div className="profile-details-desktop">
                <div className="profile-details-name-row">
                  <span className="profile-uname">{currentUser.name}</span>
                  <span className={`role-tag-badge ${getRoleBadgeClass(currentUser.role)}`}>
                    {currentUser.role}
                  </span>
                </div>
              </div>
              <button onClick={onLogout} className="btn-logout" title="Sign Out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button onClick={onAuthClick} className="btn-primary signin-navbar-btn">
              <User size={16} />
              <span>Sign In</span>
            </button>
          )}

          {/* MOBILE TOGGLE */}
          <button className="mobile-toggle-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Compass size={24} />
          </button>
        </div>
      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="mobile-dropdown glass-panel-elevated animate-fade-in">
          <button onClick={() => handleNavClick('home')} className={`mobile-nav-btn ${activeView === 'home' ? 'mobile-nav-btn-active' : ''}`}>
            <span>Explore</span>
          </button>
          <button onClick={() => handleNavClick('dashboard')} className={`mobile-nav-btn ${activeView === 'dashboard' ? 'mobile-nav-btn-active' : ''}`}>
            <span>My Tickets ({bookingsCount})</span>
          </button>
          {currentUser && (currentUser.role === 'organizer' || currentUser.role === 'admin') && (
            <button onClick={() => handleNavClick('creator')} className={`mobile-nav-btn ${activeView === 'creator' ? 'mobile-nav-btn-active' : ''}`}>
              <span>Creator Studio</span>
            </button>
          )}
        </div>
      )}

      <style>{`
        .fixed-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          z-index: 100;
          display: flex;
          align-items: center;
          background: rgba(11, 13, 25, 0.4);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          transition: var(--transition-smooth);
        }

        .navbar-scrolled {
          height: 70px;
          background: rgba(13, 16, 30, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .navbar-container {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

        .logo-icon-wrapper {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, hsl(var(--color-violet)), hsl(var(--color-pink)));
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--glow-violet);
        }

        .logo-icon {
          color: white;
          transform: rotate(-15deg);
        }

        .logo-text {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .logo-highlight {
          background: linear-gradient(135deg, hsl(var(--color-pink)), hsl(var(--color-cyan)));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .navbar-menu {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 4px;
          border-radius: 30px;
        }

        @media (max-width: 768px) {
          .navbar-menu { display: none; }
        }

        .nav-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          font-weight: 600;
          font-size: 0.9rem;
          border-radius: 20px;
          color: hsl(var(--text-secondary));
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .nav-btn:hover {
          color: white;
          background: rgba(255, 255, 255, 0.05);
        }

        .nav-btn-active {
          color: white;
          background: linear-gradient(135deg, hsl(var(--color-violet) / 0.8), hsl(var(--color-pink) / 0.8));
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.25);
        }

        .nav-badge {
          background: hsl(var(--color-pink));
          color: white;
          font-size: 0.75rem;
          font-weight: 700;
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* ACTIONS */
        .navbar-indicator-btn {
          position: relative;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .navbar-indicator-btn:hover {
          background: rgba(255, 255, 255, 0.07);
          transform: translateY(-2px);
        }

        .border-pink-glow:hover { border-color: hsl(var(--color-pink)); box-shadow: var(--glow-pink); }
        .border-cyan-glow { border-color: hsl(var(--color-cyan) / 0.5); }
        .border-cyan-glow:hover { border-color: hsl(var(--color-cyan)); box-shadow: var(--glow-cyan); }

        .navbar-action-pink { color: hsl(var(--color-pink)); fill: hsl(var(--color-pink) / 0.3); }
        .navbar-action-cyan { color: hsl(var(--color-cyan)); }

        .action-bubble {
          position: absolute;
          top: -5px;
          right: -5px;
          font-size: 0.65rem;
          font-weight: 800;
          color: white;
          width: 16px;
          height: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        }

        .bg-pink { background: hsl(var(--color-pink)); }
        .bg-cyan { background: hsl(var(--color-cyan)); }

        /* BELL ANIMATION */
        @keyframes bellRing {
          0%, 100% { transform: rotate(0deg); }
          20%, 60% { transform: rotate(15deg); }
          40%, 80% { transform: rotate(-15deg); }
        }

        .animate-bell {
          animation: bellRing 1.5s ease infinite;
          transform-origin: top center;
        }

        /* --- NOTIFICATION CENTER DROPDOWN --- */
        .notification-bell-container {
          position: relative;
        }

        .notifications-dropdown {
          position: absolute;
          top: 50px;
          right: 0;
          width: 320px;
          background: rgba(20, 24, 46, 0.98);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 16px;
          box-shadow: var(--shadow-premium), var(--glow-violet);
          z-index: 105;
        }

        .dropdown-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 8px;
          margin-bottom: 10px;
        }

        .dropdown-header h4 {
          font-size: 0.9rem;
          color: white;
        }

        .header-actions {
          display: flex;
          gap: 8px;
        }

        .action-txt-btn {
          font-size: 0.7rem;
          font-weight: 700;
          color: hsl(var(--text-muted));
          cursor: pointer;
        }

        .action-txt-btn:hover { color: hsl(var(--color-cyan)); }
        .red-hover:hover { color: #ef4444; }

        .dropdown-list {
          max-height: 240px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .notif-empty-state {
          padding: 24px;
          text-align: center;
          color: hsl(var(--text-muted));
          font-size: 0.8rem;
        }

        .notif-empty-state span {
          font-size: 1.8rem;
          display: block;
          margin-bottom: 6px;
        }

        .notif-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.02);
          transition: var(--transition-smooth);
          position: relative;
        }

        .notif-unread {
          background: rgba(255,255,255,0.02);
          border-color: rgba(6, 182, 212, 0.15);
        }

        .notif-read {
          opacity: 0.75;
        }

        .notif-icon-success { color: hsl(var(--color-green)); }
        .notif-icon-warning { color: hsl(var(--color-pink)); }
        .notif-icon-info { color: hsl(var(--color-cyan)); }

        .notif-details {
          flex: 1;
        }

        .notif-text {
          font-size: 0.78rem;
          color: white;
          line-height: 1.4;
        }

        .notif-time {
          font-size: 0.65rem;
          color: hsl(var(--text-muted));
          margin-top: 4px;
          display: block;
        }

        .unread-pulse-dot {
          width: 6px;
          height: 6px;
          background: hsl(var(--color-cyan));
          border-radius: 50%;
          box-shadow: var(--glow-cyan);
          position: absolute;
          top: 12px;
          right: 10px;
        }

        /* PROFILE COCKPIT */
        .user-profile-cockpit {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 4px 10px 4px 4px;
          border-radius: 30px;
        }

        .profile-bubble-grad {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, hsl(var(--color-cyan)), hsl(var(--color-violet)));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.8rem;
          color: white;
        }

        .profile-details-desktop {
          display: flex;
          flex-direction: column;
        }

        @media (max-width: 900px) {
          .profile-details-desktop { display: none; }
        }

        .profile-uname {
          font-size: 0.85rem;
          font-weight: 700;
          color: white;
        }

        .profile-details-name-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .role-tag-badge {
          font-size: 0.6rem;
          font-weight: 800;
          padding: 1px 5px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .role-badge-user { background: rgba(255,255,255,0.08); color: hsl(var(--text-secondary)); }
        .role-badge-org { background: hsl(var(--color-violet) / 0.15); border: 1px solid hsl(var(--color-violet) / 0.3); color: hsl(var(--color-violet)); }
        .role-badge-admin { background: hsl(var(--color-pink) / 0.15); border: 1px solid hsl(var(--color-pink) / 0.3); color: hsl(var(--color-pink)); }

        .btn-logout {
          color: hsl(var(--text-muted));
          cursor: pointer;
          transition: var(--transition-smooth);
          display: flex;
          align-items: center;
          margin-left: 4px;
        }

        .btn-logout:hover {
          color: #ef4444;
        }

        .signin-navbar-btn {
          padding: 8px 16px;
          font-size: 0.85rem;
          border-radius: 12px;
        }

        .mobile-toggle-btn {
          display: none;
          color: white;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .mobile-toggle-btn { display: block; }
          .signin-navbar-btn { padding: 8px 12px; }
        }

        .mobile-dropdown {
          position: absolute;
          top: 85px;
          right: 16px;
          width: calc(100vw - 32px);
          max-width: 320px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          z-index: 99;
        }

        .mobile-nav-btn {
          padding: 12px 16px;
          border-radius: 12px;
          font-weight: 600;
          color: hsl(var(--text-secondary));
          width: 100%;
          cursor: pointer;
          text-align: left;
          transition: var(--transition-smooth);
        }

        .mobile-nav-btn:hover { background: rgba(255,255,255,0.05); color: white; }
        .mobile-nav-btn-active {
          color: white;
          background: linear-gradient(135deg, hsl(var(--color-violet)), hsl(var(--color-pink)));
        }
      `}</style>
    </nav>
  );
}
