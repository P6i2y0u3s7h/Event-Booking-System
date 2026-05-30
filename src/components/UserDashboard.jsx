import React, { useState } from 'react';
import { Calendar, MapPin, Ticket, Heart, Clock, Trash2, ArrowRight, Eye, AlertTriangle, User, LogIn } from 'lucide-react';

export default function UserDashboard({
  currentUser = null,
  bookings = [],
  savedEvents = [],
  events = [],
  onCancelBooking,
  onSaveToggle,
  onViewEvent,
  onNavigateHome,
  onAuthClick
}) {
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' or 'saved'
  const [selectedTicket, setSelectedTicket] = useState(null); // For viewing full ticket details in an overlay
  const [cancellingId, setCancellingId] = useState(null); // ID of booking being cancelled

  // Format date utility
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleCancelRequest = (bookingId) => {
    setCancellingId(bookingId);
  };

  const confirmCancel = () => {
    if (cancellingId) {
      onCancelBooking(cancellingId);
      setCancellingId(null);
    }
  };

  // Generate QR segments for ticket views
  const qrGrid = Array.from({ length: 7 }).map((_, rIdx) => 
    Array.from({ length: 7 }).map((_, cIdx) => 
      (rIdx + cIdx) % 2 === 0 || (rIdx < 2 && cIdx < 2) || (rIdx > 4 && cIdx < 2) || (rIdx < 2 && cIdx > 4)
    )
  );

  // Derive user initials for avatar
  const getUserInitials = () => {
    if (!currentUser) return '?';
    return currentUser.name
      ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
      : currentUser.username?.slice(0, 2).toUpperCase() || '?';
  };

  // If not logged in, show a sign-in gate
  if (!currentUser) {
    return (
      <div className="dashboard-page animate-fade-in">
        <div className="auth-gate-state glass-panel">
          <div className="auth-gate-icon">
            <User size={40} />
          </div>
          <h2>Sign In to View Your Dashboard</h2>
          <p>Access your booked tickets, saved events, and account details by signing in to your VibePass account.</p>
          <div className="auth-gate-actions">
            <button onClick={onAuthClick} className="btn-primary">
              <LogIn size={18} />
              <span>Sign In / Register</span>
            </button>
            <button onClick={onNavigateHome} className="btn-secondary">
              <span>Browse Events</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page animate-fade-in">
      {/* DASHBOARD HEADER */}
      <div className="dashboard-header glass-panel">
        <div className="header-profile-bubble">{getUserInitials()}</div>
        <div className="header-user-info">
          <h2>Welcome Back, {currentUser.name || currentUser.username}!</h2>
          <p>Manage your booked experiences, tickets, and bookmarks in one secure cockpit.</p>
        </div>
      </div>

      {/* TABS SELECTOR */}
      <div className="dashboard-tabs">
        <button
          onClick={() => setActiveTab('bookings')}
          className={`dash-tab ${activeTab === 'bookings' ? 'dash-tab-active' : ''}`}
        >
          <Ticket size={18} />
          <span>My Tickets ({bookings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`dash-tab ${activeTab === 'saved' ? 'dash-tab-active' : ''}`}
        >
          <Heart size={18} />
          <span>Saved Events ({savedEvents.length})</span>
        </button>
      </div>

      {/* TAB CONTENT: BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="tab-pane">
          {bookings.length === 0 ? (
            <div className="empty-state glass-panel">
              <Ticket size={48} className="empty-icon" />
              <h3>No tickets booked yet</h3>
              <p>Explore our trending catalog and reserve premium seats for upcoming concerts, gaming expos, or stand-up shows.</p>
              <button onClick={onNavigateHome} className="btn-primary">
                <span>Browse Events</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="bookings-grid">
              {bookings.map((booking) => (
                <div key={booking.id} className="booking-card-glass glass-panel animate-fade-in">
                  <div className="booking-banner">
                    <img src={booking.eventImage} alt={booking.eventTitle} className="booking-banner-img" />
                    <div className="booking-banner-overlay"></div>
                    <span className="booking-id-tag">{booking.id}</span>
                  </div>

                  <div className="booking-card-body">
                    <h3 className="booking-title">{booking.eventTitle}</h3>
                    
                    <div className="booking-meta-details">
                      <div className="meta-row">
                        <Calendar size={14} className="meta-icon" />
                        <span>{formatDate(booking.eventDate)} • {booking.eventTime}</span>
                      </div>
                      <div className="meta-row">
                        <MapPin size={14} className="meta-icon" />
                        <span>{booking.eventLocation}</span>
                      </div>
                      <div className="meta-row">
                        <Ticket size={14} className="meta-icon" />
                        <span className="seats-highlight">Seats: {booking.seats.join(', ')}</span>
                      </div>
                    </div>

                    <div className="booking-card-footer">
                      <button onClick={() => handleCancelRequest(booking.id)} className="btn-cancel-ticket">
                        <Trash2 size={15} />
                        <span>Cancel Booking</span>
                      </button>
                      
                      <button onClick={() => setSelectedTicket(booking)} className="btn-primary view-ticket-btn">
                        <Eye size={15} />
                        <span>View Pass</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: SAVED EVENTS */}
      {activeTab === 'saved' && (
        <div className="tab-pane">
          {savedEvents.length === 0 ? (
            <div className="empty-state glass-panel">
              <Heart size={48} className="empty-icon" />
              <h3>No saved events</h3>
              <p>Bookmark events you are interested in by clicking the heart button on any event card, and they will appear here!</p>
              <button onClick={onNavigateHome} className="btn-primary">
                <span>Explore Catalog</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="saved-grid">
              {savedEvents.map((event) => (
                <div key={event.id} className="saved-event-row glass-panel animate-fade-in">
                  <img src={event.image} alt={event.title} className="saved-row-img" />
                  
                  <div className="saved-row-details">
                    <h4 className="saved-row-title">{event.title}</h4>
                    <div className="saved-row-meta">
                      <div className="meta-row">
                        <Calendar size={13} />
                        <span>{formatDate(event.date)}</span>
                      </div>
                      <div className="meta-row">
                        <MapPin size={13} />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="saved-row-actions">
                    <button
                      onClick={() => onSaveToggle(event.id)}
                      className="btn-heart-remove"
                      title="Remove from saved"
                    >
                      <Heart size={16} className="heart-icon-active" />
                    </button>
                    <button onClick={() => onViewEvent(event.id)} className="btn-secondary">
                      <span>View</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TICKET DETAILS OVERLAY OVERLAY */}
      {selectedTicket && (
        <div className="ticket-overlay" onClick={() => setSelectedTicket(null)}>
          <div className="ticket-overlay-box glass-panel-elevated animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="overlay-header">
              <h3>VibePass Secure Ticket Pass</h3>
              <button onClick={() => setSelectedTicket(null)} className="close-btn"><X size={20} /></button>
            </div>

            <div className="overlay-ticket-pass">
              <div className="pass-cutout cutout-left"></div>
              <div className="pass-cutout cutout-right"></div>

              <div className="pass-header">
                <h2>{selectedTicket.eventTitle}</h2>
                <span className="pass-id">{selectedTicket.id}</span>
              </div>

              <div className="pass-grid">
                <div>
                  <span className="pass-lbl">Attendee</span>
                  <span className="pass-val">{selectedTicket.attendee.name}</span>
                </div>
                <div>
                  <span className="pass-lbl">Seats Reserved</span>
                  <span className="pass-val val-seats">{selectedTicket.seats.join(', ')}</span>
                </div>
                <div>
                  <span className="pass-lbl">Date</span>
                  <span className="pass-val">{formatDate(selectedTicket.eventDate)}</span>
                </div>
                <div>
                  <span className="pass-lbl">Time</span>
                  <span className="pass-val">{selectedTicket.eventTime}</span>
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <span className="pass-lbl">Venue / Location</span>
                  <span className="pass-val">{selectedTicket.eventLocation}</span>
                </div>
              </div>

              <div className="pass-divider"></div>

              <div className="pass-qr-cockpit">
                <div className="pass-qr-sim">
                  {qrGrid.map((row, r) => (
                    <div key={r} className="qr-row">
                      {row.map((cell, c) => (
                        <span
                          key={c}
                          className={`qr-dot ${cell ? 'qr-dot-colored' : ''}`}
                        ></span>
                      ))}
                    </div>
                  ))}
                </div>
                <p className="pass-instructions">Scan this barcode at the deck gates. Premium lounge entry included.</p>
              </div>
            </div>

            <button
              onClick={() => alert("Downloading PDF Pass to your local drive...")}
              className="btn-primary overlay-download-btn"
            >
              <span>Download PDF Ticket</span>
            </button>
          </div>
        </div>
      )}

      {/* CANCELLATION CONFIRMATION MODAL */}
      {cancellingId && (
        <div className="cancel-confirm-overlay">
          <div className="cancel-confirm-box glass-panel-elevated animate-fade-in">
            <div className="confirm-icon-wrap">
              <AlertTriangle size={32} />
            </div>
            <h3>Cancel Booking?</h3>
            <p>Are you sure you want to cancel your reservation for this event? Your seats will be released back to the general pool, and a mock refund of <strong>100%</strong> will be issued to your bank card.</p>
            
            <div className="confirm-actions">
              <button onClick={() => setCancellingId(null)} className="btn-secondary">
                <span>Keep Ticket</span>
              </button>
              <button onClick={confirmCancel} className="btn-confirm-cancel">
                <span>Confirm Cancellation</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* AUTH GATE */
        .auth-gate-state {
          padding: 80px 40px;
          text-align: center;
          max-width: 520px;
          margin: 80px auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .auth-gate-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, hsl(var(--color-violet) / 0.15), hsl(var(--color-pink) / 0.15));
          border: 1px solid hsl(var(--color-violet) / 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: hsl(var(--color-violet));
          box-shadow: var(--glow-violet);
        }

        .auth-gate-state h2 {
          font-size: 1.6rem;
          color: white;
        }

        .auth-gate-state p {
          font-size: 0.95rem;
          color: hsl(var(--text-secondary));
          line-height: 1.6;
          max-width: 380px;
        }

        .auth-gate-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 8px;
        }

        .dashboard-page {
          width: 100%;
        }

        .dashboard-header {
          padding: 30px;
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 40px;
        }

        @media (max-width: 576px) {
          .dashboard-header {
            flex-direction: column;
            text-align: center;
            padding: 20px;
          }
        }

        .header-profile-bubble {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, hsl(var(--color-pink)), hsl(var(--color-violet)));
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.5rem;
          color: white;
          box-shadow: var(--glow-pink);
        }

        .header-user-info h2 {
          font-size: 1.6rem;
          color: white;
          margin-bottom: 4px;
        }

        .header-user-info p {
          font-size: 0.95rem;
          color: hsl(var(--text-secondary));
        }

        /* TABS */
        .dashboard-tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 8px;
        }

        .dash-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          font-weight: 600;
          color: hsl(var(--text-secondary));
          cursor: pointer;
          border-radius: 8px;
          transition: var(--transition-smooth);
        }

        .dash-tab:hover {
          color: white;
          background: rgba(255, 255, 255, 0.03);
        }

        .dash-tab-active {
          color: white;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
        }

        /* PANES */
        .empty-state {
          padding: 60px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
          max-width: 500px;
          margin: 40px auto;
        }

        .empty-icon {
          color: hsl(var(--color-violet) / 0.5);
          animation: spin-slow 15s linear infinite;
        }

        .empty-state h3 {
          font-size: 1.3rem;
          color: white;
        }

        .empty-state p {
          font-size: 0.9rem;
          color: hsl(var(--text-secondary));
          line-height: 1.6;
        }

        /* BOOKINGS GRID */
        .bookings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .booking-card-glass {
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .booking-banner {
          position: relative;
          width: 100%;
          height: 140px;
        }

        .booking-banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .booking-banner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(13,16,30,0.9) 100%);
        }

        .booking-id-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(13, 16, 30, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: hsl(var(--color-cyan));
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .booking-card-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .booking-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: white;
          margin-bottom: 12px;
        }

        .booking-meta-details {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: hsl(var(--text-secondary));
        }

        .meta-icon {
          color: hsl(var(--color-violet));
        }

        .seats-highlight {
          color: hsl(var(--color-pink));
          font-weight: 700;
        }

        .booking-card-footer {
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          padding-top: 14px;
          display: flex;
          justify-content: space-between;
          margin-top: auto;
        }

        .btn-cancel-ticket {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          color: hsl(var(--text-muted));
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .btn-cancel-ticket:hover {
          color: #ef4444;
        }

        .view-ticket-btn {
          padding: 8px 14px;
          font-size: 0.8rem;
          border-radius: 8px;
        }

        /* SAVED ROWS LIST */
        .saved-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .saved-event-row {
          display: flex;
          align-items: center;
          padding: 16px;
          gap: 20px;
        }

        @media (max-width: 576px) {
          .saved-event-row {
            flex-direction: column;
            text-align: center;
          }
        }

        .saved-row-img {
          width: 80px;
          height: 60px;
          object-fit: cover;
          border-radius: 8px;
        }

        .saved-row-details {
          flex: 1;
        }

        .saved-row-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: white;
          margin-bottom: 4px;
        }

        .saved-row-meta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .saved-row-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .btn-heart-remove {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(236, 72, 153, 0.1);
          border: 1px solid rgba(236, 72, 153, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: hsl(var(--color-pink));
          cursor: pointer;
          transition: var(--transition-bounce);
        }

        .btn-heart-remove:hover {
          transform: scale(1.1);
          background: rgba(236, 72, 153, 0.2);
        }

        .heart-icon-active {
          fill: hsl(var(--color-pink));
        }

        /* TICKET PASS OVERLAY */
        .ticket-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(11, 13, 25, 0.85);
          backdrop-filter: blur(8px);
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ticket-overlay-box {
          width: 100%;
          max-width: 440px;
          background: rgba(20, 24, 46, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-premium), var(--glow-violet);
        }

        .overlay-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 12px;
        }

        .overlay-header h3 {
          font-size: 1.15rem;
          color: white;
        }

        .overlay-ticket-pass {
          position: relative;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(13, 16, 30, 0.95) 100%);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 20px;
        }

        .pass-cutout {
          position: absolute;
          top: 110px;
          width: 12px;
          height: 12px;
          background: rgb(20, 24, 46);
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .pass-cutout.cutout-left { left: -6px; }
        .pass-cutout.cutout-right { right: -6px; }

        .pass-header h2 {
          font-size: 1.15rem;
          font-weight: 800;
          color: white;
        }

        .pass-id {
          font-size: 0.7rem;
          color: hsl(var(--color-cyan));
          font-family: var(--font-display);
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .pass-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 16px;
        }

        .pass-lbl {
          font-size: 0.6rem;
          font-weight: 700;
          text-transform: uppercase;
          color: hsl(var(--text-muted));
          letter-spacing: 0.05em;
        }

        .pass-val {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: white;
          margin-top: 1px;
        }

        .val-seats {
          color: hsl(var(--color-pink));
          font-weight: 800;
        }

        .pass-divider {
          height: 1px;
          border-top: 1px dashed rgba(255, 255, 255, 0.15);
          margin: 16px 0;
        }

        .pass-qr-cockpit {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .pass-qr-sim {
          display: flex;
          flex-direction: column;
          gap: 3px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 8px;
          border-radius: 6px;
        }

        .pass-instructions {
          font-size: 0.75rem;
          color: hsl(var(--text-secondary));
          line-height: 1.4;
        }

        .overlay-download-btn {
          width: 100%;
          justify-content: center;
        }

        /* CANCEL CONFIRMATION OVERLAY */
        .cancel-confirm-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(11, 13, 25, 0.9);
          backdrop-filter: blur(8px);
          z-index: 250;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .cancel-confirm-box {
          width: 100%;
          max-width: 420px;
          background: rgba(20, 24, 46, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-lg);
          padding: 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          box-shadow: var(--shadow-premium), 0 0 30px rgba(239, 68, 68, 0.2);
        }

        .confirm-icon-wrap {
          width: 60px;
          height: 60px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cancel-confirm-box h3 {
          font-size: 1.30rem;
          color: white;
        }

        .cancel-confirm-box p {
          font-size: 0.85rem;
          color: hsl(var(--text-secondary));
          line-height: 1.6;
        }

        .confirm-actions {
          display: flex;
          gap: 10px;
          width: 100%;
        }

        .confirm-actions button {
          flex: 1;
          justify-content: center;
        }

        .btn-confirm-cancel {
          background: #ef4444;
          color: white;
          font-weight: 600;
          border-radius: var(--border-radius-md);
          padding: 12px 24px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          transition: var(--transition-smooth);
        }

        .btn-confirm-cancel:hover {
          background: #dc2626;
          box-shadow: 0 0 20px rgba(239, 68, 68, 0.3);
        }
      `}</style>
    </div>
  );
}
