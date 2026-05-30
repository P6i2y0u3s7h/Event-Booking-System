import React, { useState } from 'react';
import {
  ArrowLeft, Calendar, MapPin, Clock, Users,
  HelpCircle, CreditCard, Star, Trash2, ShieldAlert, Edit3, Check, X
} from 'lucide-react';

export default function EventDetail({ event, onBack, onBookClick, reviews = [], onAddReview, onDeleteReview, currentUser }) {
  const {
    id,
    title,
    category,
    date,
    time,
    location,
    price,
    image,
    description,
    organizer = 'VibePass Productions',
    speakers = []
  } = event;

  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Review form state
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const occupiedSeats = ['A-3', 'A-4', 'B-6', 'C-1', 'C-2', 'D-5', 'E-8'];
  const rows = [
    { label: 'A', type: 'vip', priceMultiplier: 1.5 },
    { label: 'B', type: 'vip', priceMultiplier: 1.5 },
    { label: 'C', type: 'standard', priceMultiplier: 1.0 },
    { label: 'D', type: 'standard', priceMultiplier: 1.0 },
    { label: 'E', type: 'standard', priceMultiplier: 1.0 }
  ];
  const seatsPerRow = 8;

  const eventReviews = reviews.filter(r => r.eventId === id);
  const avgRating = eventReviews.length > 0
    ? (eventReviews.reduce((s, r) => s + r.rating, 0) / eventReviews.length)
    : 0;

  // Distribution per star level
  const distribution = [5, 4, 3, 2, 1].map(star => {
    const count = eventReviews.filter(r => r.rating === star).length;
    const pct = eventReviews.length > 0 ? Math.round((count / eventReviews.length) * 100) : 0;
    return { star, count, pct };
  });

  const alreadyReviewed = currentUser
    ? eventReviews.some(r => r.userId === currentUser.id)
    : false;

  const handleSeatClick = (seatCode, seatPrice) => {
    if (occupiedSeats.includes(seatCode)) return;
    if (selectedSeats.some(s => s.code === seatCode)) {
      setSelectedSeats(selectedSeats.filter(s => s.code !== seatCode));
    } else {
      setSelectedSeats([...selectedSeats, { code: seatCode, price: seatPrice }]);
    }
  };

  const getSeatSubtotal = () => selectedSeats.reduce((s, seat) => s + seat.price, 0);

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!selectedRating || !reviewComment.trim()) return;
    onAddReview({
      id: 'RVW-' + Math.floor(100000 + Math.random() * 900000),
      eventId: id,
      userId: currentUser.id,
      userName: currentUser.name,
      rating: selectedRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString()
    });
    setReviewSubmitted(true);
    setSelectedRating(0);
    setReviewComment('');
  };

  const faqs = [
    { q: 'Is there a refund policy?', a: 'Yes! Full refund up to 24 hours before the event via My Tickets dashboard.' },
    { q: 'Can I transfer my tickets?', a: 'Absolutely — download your PDF pass and share the secure QR code.' },
    { q: 'Are seats assigned?', a: 'Yes, use the interactive seat chart above to choose your exact VIP or Regular position.' },
    { q: 'What should I bring?', a: 'Your ticket QR code (phone or printed) and a valid photo ID.' }
  ];

  const renderStars = (rating, size = 18, interactive = false) => {
    return [1, 2, 3, 4, 5].map(star => {
      const filled = interactive ? (hoverRating || selectedRating) >= star : rating >= star;
      const halfFilled = !interactive && rating >= star - 0.5 && rating < star;
      return (
        <Star
          key={star}
          size={size}
          className={`star-icon ${filled ? 'star-filled' : halfFilled ? 'star-half' : 'star-empty'} ${interactive ? 'star-interactive' : ''}`}
          onMouseEnter={interactive ? () => setHoverRating(star) : undefined}
          onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
          onClick={interactive ? () => setSelectedRating(star) : undefined}
        />
      );
    });
  };

  return (
    <div className="detail-page animate-fade-in">
      {/* HERO BANNER */}
      <div className="detail-hero-banner">
        <img src={image} alt={title} className="detail-backdrop-img" />
        <div className="detail-hero-overlay"></div>
        <div className="banner-content">
          <button onClick={onBack} className="back-btn-glass">
            <ArrowLeft size={18} /><span>Back to explore</span>
          </button>
          <span className="category-glow-tag">{category}</span>
          <h1 className="detail-title">{title}</h1>
          {avgRating > 0 && (
            <div className="hero-rating-row">
              <div className="hero-stars">{renderStars(avgRating, 16)}</div>
              <span className="hero-rating-num">{avgRating.toFixed(1)}</span>
              <span className="hero-rating-count">({eventReviews.length} review{eventReviews.length !== 1 ? 's' : ''})</span>
            </div>
          )}
          <div className="detail-quick-meta">
            <div className="meta-bubble"><Calendar size={16} /><span>{formattedDate}</span></div>
            <div className="meta-bubble"><MapPin size={16} /><span>{location}</span></div>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="detail-grid">
        <div className="detail-main">

          {/* DESCRIPTION */}
          <section className="detail-section glass-panel">
            <h2 className="section-title">About the Event</h2>
            <p className="section-text">{description}</p>
          </section>

          {/* SPEAKERS */}
          {speakers.length > 0 && (
            <section className="detail-section glass-panel">
              <h2 className="section-title">Event Speakers & Lineup</h2>
              <div className="speakers-grid">
                {speakers.map((sp, idx) => (
                  <div key={idx} className="speaker-card">
                    <div className="speaker-avatar-grad">{sp.charAt(0)}</div>
                    <div>
                      <h4 className="speaker-name">{sp}</h4>
                      <p className="speaker-role">Guest Star & Expert</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* SEAT SELECTION */}
          <section className="detail-section glass-panel">
            <div className="seatmap-header-row">
              <h2 className="section-title">Choose Your Seat</h2>
              <div className="seat-legends">
                <div className="legend-item"><span className="legend-dot legend-available"></span><span>Available</span></div>
                <div className="legend-item"><span className="legend-dot legend-vip"></span><span>VIP</span></div>
                <div className="legend-item"><span className="legend-dot legend-selected"></span><span>Selected</span></div>
                <div className="legend-item"><span className="legend-dot legend-booked"></span><span>Taken</span></div>
              </div>
            </div>
            <div className="stage-board"><span className="stage-text">STAGE / STAGE FRONT</span></div>
            <div className="seat-grid-container">
              {rows.map((row) => (
                <div key={row.label} className="seat-row-wrapper">
                  <span className="row-indicator">{row.label}</span>
                  <div className="row-seats">
                    {Array.from({ length: seatsPerRow }).map((_, seatIdx) => {
                      const seatNum = seatIdx + 1;
                      const seatCode = `${row.label}-${seatNum}`;
                      const isBooked = occupiedSeats.includes(seatCode);
                      const isSelected = selectedSeats.some(s => s.code === seatCode);
                      const seatPrice = Math.round(price * row.priceMultiplier);
                      let seatClass = row.type === 'vip' ? 'seat-btn-vip' : 'seat-btn-available';
                      if (isSelected) seatClass = 'seat-btn-selected';
                      if (isBooked) seatClass = 'seat-btn-booked';
                      return (
                        <button
                          key={seatCode}
                          onClick={() => handleSeatClick(seatCode, seatPrice)}
                          disabled={isBooked}
                          className={`seat-btn ${seatClass}`}
                          title={`${seatCode} — $${seatPrice}`}
                        >
                          <span className="seat-tooltip">${seatPrice}</span>
                          {seatNum}
                        </button>
                      );
                    })}
                  </div>
                  <span className="row-indicator">{row.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ─────────────── RATINGS & REVIEWS MODULE ─────────────── */}
          <section className="detail-section glass-panel reviews-section">
            <h2 className="section-title">Ratings &amp; Reviews</h2>

            {eventReviews.length > 0 ? (
              <div className="reviews-overview">
                {/* Big average score */}
                <div className="avg-score-block">
                  <span className="avg-number">{avgRating.toFixed(1)}</span>
                  <div className="avg-stars">{renderStars(avgRating, 20)}</div>
                  <span className="avg-count">{eventReviews.length} review{eventReviews.length !== 1 ? 's' : ''}</span>
                </div>

                {/* Distribution bars */}
                <div className="distribution-bars">
                  {distribution.map(({ star, count, pct }) => (
                    <div key={star} className="dist-row">
                      <span className="dist-label">{star}★</span>
                      <div className="dist-track">
                        <div
                          className="dist-fill"
                          style={{ width: `${pct}%`, background: star >= 4 ? 'hsl(var(--color-cyan))' : star === 3 ? 'hsl(var(--color-violet))' : '#ef4444' }}
                        ></div>
                      </div>
                      <span className="dist-count">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="no-reviews-placeholder">
                <Star size={36} className="empty-star-icon" />
                <p>No reviews yet — be the first to rate this event!</p>
              </div>
            )}

            {/* ADD REVIEW FORM */}
            {currentUser ? (
              alreadyReviewed || reviewSubmitted ? (
                <div className="review-submitted-msg animate-fade-in">
                  <Check size={18} className="check-icon" />
                  <span>Thanks! Your review has been posted.</span>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="review-form animate-fade-in">
                  <h3 className="review-form-title">Leave Your Review</h3>
                  <div className="star-picker-row">
                    {renderStars(selectedRating, 28, true)}
                    {selectedRating > 0 && (
                      <span className="selected-rating-label">
                        {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'][selectedRating]}
                      </span>
                    )}
                  </div>
                  <textarea
                    className="glass-input review-textarea"
                    rows="3"
                    placeholder="Share what made this event special (or not)..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    disabled={!selectedRating}
                    className={`btn-primary review-submit-btn ${!selectedRating ? 'btn-disabled' : ''}`}
                  >
                    Post Review
                  </button>
                </form>
              )
            ) : (
              <div className="review-auth-prompt">
                <ShieldAlert size={18} />
                <span>Please <strong>sign in</strong> to leave a review.</span>
              </div>
            )}

            {/* COMMENTS FEED */}
            {eventReviews.length > 0 && (
              <div className="reviews-feed">
                {eventReviews.map((rev) => (
                  <div key={rev.id} className="review-card animate-fade-in">
                    <div className="review-header-row">
                      <div className="reviewer-avatar">{rev.userName.charAt(0)}</div>
                      <div className="reviewer-meta">
                        <span className="reviewer-name">{rev.userName}</span>
                        <span className="review-date">
                          {new Date(rev.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <div className="review-stars-display">{renderStars(rev.rating, 14)}</div>
                      {/* Admin delete button */}
                      {currentUser?.role === 'admin' && (
                        <button
                          onClick={() => onDeleteReview(rev.id)}
                          className="review-delete-btn"
                          title="Delete review (Admin)"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                    <p className="review-comment">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* FAQ */}
          <section className="detail-section glass-panel">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={idx} className="faq-item">
                    <button onClick={() => setActiveFaq(isOpen ? null : idx)} className="faq-question">
                      <HelpCircle size={18} className="faq-q-icon" />
                      <span>{faq.q}</span>
                    </button>
                    {isOpen && <div className="faq-answer animate-fade-in"><p>{faq.a}</p></div>}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* SIDEBAR */}
        <div className="detail-sidebar">
          <div className="glass-panel-elevated sidebar-card">
            <h3 className="sidebar-heading">Schedule &amp; Location</h3>
            <div className="sidebar-details-list">
              <div className="sidebar-detail-row">
                <Calendar className="sidebar-icon" />
                <div><h4 className="row-title">Date</h4><p className="row-subtitle">{formattedDate}</p></div>
              </div>
              <div className="sidebar-detail-row">
                <Clock className="sidebar-icon" />
                <div><h4 className="row-title">Time</h4><p className="row-subtitle">{time}</p></div>
              </div>
              <div className="sidebar-detail-row">
                <MapPin className="sidebar-icon" />
                <div><h4 className="row-title">Venue</h4><p className="row-subtitle">{location}</p></div>
              </div>
              <div className="sidebar-detail-row">
                <Users className="sidebar-icon" />
                <div><h4 className="row-title">Organized By</h4><p className="row-subtitle">{organizer}</p></div>
              </div>
            </div>

            <div className="booking-summary-box">
              {selectedSeats.length > 0 ? (
                <div className="summary-active animate-fade-in">
                  <div className="summary-title-row">
                    <span>Seats Selected:</span>
                    <span className="selected-seats-badge">{selectedSeats.map(s => s.code).join(', ')}</span>
                  </div>
                  <div className="summary-price-row">
                    <span>Subtotal:</span>
                    <span className="summary-grand-total">${getSeatSubtotal()}</span>
                  </div>
                </div>
              ) : (
                <p className="summary-placeholder">Select seats from the chart above to reserve your tickets.</p>
              )}
            </div>

            <button
              onClick={() => currentUser ? onBookClick(selectedSeats, getSeatSubtotal()) : null}
              disabled={selectedSeats.length === 0}
              className={`btn-primary sidebar-book-btn ${selectedSeats.length === 0 || !currentUser ? 'btn-disabled' : ''}`}
            >
              <CreditCard size={18} />
              <span>{!currentUser ? 'Sign in to book' : 'Confirm & Book Tickets'}</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .detail-page { width: 100%; }

        .detail-hero-banner {
          position: relative; width: 100%; height: 380px;
          border-radius: var(--border-radius-lg); overflow: hidden;
          margin-bottom: 40px; box-shadow: var(--shadow-premium);
        }

        .detail-backdrop-img { width: 100%; height: 100%; object-fit: cover; }
        .detail-hero-overlay {
          position: absolute; top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(to bottom, rgba(11,13,25,0.4) 0%, rgba(11,13,25,0.95) 100%);
        }

        .banner-content { position: absolute; bottom: 40px; left: 40px; right: 40px; z-index: 2; }
        @media (max-width: 768px) { .detail-hero-banner { height: 300px; } .banner-content { bottom: 20px; left: 20px; right: 20px; } }

        .back-btn-glass {
          display: flex; align-items: center; gap: 8px; padding: 8px 16px;
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15);
          border-radius: 20px; color: white; font-weight: 600; font-size: 0.85rem;
          cursor: pointer; margin-bottom: 24px; width: fit-content; transition: var(--transition-bounce);
        }
        .back-btn-glass:hover { background: rgba(255,255,255,0.2); transform: translateX(-4px); }

        .category-glow-tag {
          padding: 4px 12px; background: hsl(var(--color-violet)/0.2);
          border: 1px solid hsl(var(--color-violet)/0.5); color: white;
          border-radius: 20px; font-size: 0.75rem; font-weight: 800;
          text-transform: uppercase; letter-spacing: 0.05em; box-shadow: var(--glow-violet);
        }

        .detail-title { font-size: 2.8rem; font-weight: 800; margin-top: 16px; margin-bottom: 12px; line-height: 1.15; text-shadow: 0 4px 15px rgba(0,0,0,0.5); }
        @media (max-width: 768px) { .detail-title { font-size: 1.8rem; } }

        .hero-rating-row { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
        .hero-stars { display: flex; gap: 2px; }
        .hero-rating-num { font-size: 1rem; font-weight: 800; color: #facc15; }
        .hero-rating-count { font-size: 0.8rem; color: hsl(var(--text-secondary)); }

        .detail-quick-meta { display: flex; gap: 12px; flex-wrap: wrap; }
        .meta-bubble {
          display: flex; align-items: center; gap: 8px; padding: 6px 14px;
          background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 30px; font-size: 0.85rem; color: white;
        }

        .detail-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 32px; align-items: start; }
        @media (max-width: 992px) { .detail-grid { grid-template-columns: 1fr; } }

        .detail-main { display: flex; flex-direction: column; gap: 24px; }
        .detail-section { padding: 30px; }
        @media (max-width: 768px) { .detail-section { padding: 20px; } }

        .section-title { font-size: 1.4rem; font-weight: 700; margin-bottom: 16px; color: white; }
        .section-text { font-size: 1rem; line-height: 1.7; color: hsl(var(--text-secondary)); }

        .speakers-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
        .speaker-card { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); padding: 12px; border-radius: 12px; }
        .speaker-avatar-grad { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, hsl(var(--color-pink)), hsl(var(--color-violet))); display: flex; align-items: center; justify-content: center; font-weight: 700; color: white; font-size: 1.1rem; }
        .speaker-name { font-size: 0.95rem; font-weight: 700; color: white; }
        .speaker-role { font-size: 0.75rem; color: hsl(var(--text-muted)); }

        .seatmap-header-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 24px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 16px; }
        .seat-legends { display: flex; gap: 12px; flex-wrap: wrap; }
        .legend-item { display: flex; align-items: center; gap: 6px; font-size: 0.75rem; font-weight: 600; color: hsl(var(--text-secondary)); }
        .legend-dot { width: 8px; height: 8px; border-radius: 50%; }
        .legend-available { background-color: rgba(255,255,255,0.2); }
        .legend-vip { background-color: hsl(var(--color-violet)); }
        .legend-selected { background-color: hsl(var(--color-pink)); }
        .legend-booked { background-color: rgba(255,255,255,0.05); border: 1px dashed rgba(255,255,255,0.1); }

        .stage-board { width: 80%; margin: 0 auto 30px auto; background: linear-gradient(180deg, rgba(6,182,212,0.15) 0%, rgba(0,0,0,0) 100%); border-top: 3px solid hsl(var(--color-cyan)); padding: 8px 0; border-radius: 4px; text-align: center; box-shadow: 0 -10px 20px rgba(6,182,212,0.1); }
        .stage-text { font-family: var(--font-display); font-size: 0.8rem; font-weight: 800; letter-spacing: 0.2em; color: hsl(var(--color-cyan)); text-shadow: 0 0 10px hsl(var(--color-cyan)/0.5); }

        .seat-grid-container { display: flex; flex-direction: column; gap: 12px; overflow-x: auto; align-items: center; }
        .seat-row-wrapper { display: flex; align-items: center; gap: 16px; }
        .row-indicator { font-family: var(--font-display); font-weight: 800; font-size: 0.95rem; color: hsl(var(--text-muted)); width: 16px; text-align: center; }
        .row-seats { display: flex; gap: 8px; }

        .seat-btn { position: relative; width: 32px; height: 32px; border-radius: 6px; font-size: 0.75rem; font-weight: 700; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: var(--transition-bounce); }
        .seat-tooltip { position: absolute; top: -30px; background: hsl(var(--bg-surface-elevated)); color: white; font-size: 0.65rem; padding: 2px 6px; border-radius: 4px; opacity: 0; pointer-events: none; transition: var(--transition-smooth); }
        .seat-btn:hover .seat-tooltip { opacity: 1; top: -26px; }
        .seat-btn-available { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.15); color: hsl(var(--text-secondary)); }
        .seat-btn-available:hover { background: rgba(255,255,255,0.12); border-color: white; color: white; transform: scale(1.15); }
        .seat-btn-vip { background: hsl(var(--color-violet)/0.1); border: 1px solid hsl(var(--color-violet)/0.5); color: hsl(var(--color-violet)); }
        .seat-btn-vip:hover { background: hsl(var(--color-violet)/0.25); color: white; border-color: hsl(var(--color-violet)); transform: scale(1.15); box-shadow: var(--glow-violet); }
        .seat-btn-selected { background: linear-gradient(135deg, hsl(var(--color-pink)), hsl(var(--color-violet))); border: 1px solid rgba(255,255,255,0.2); color: white; transform: scale(1.1); box-shadow: var(--glow-pink); }
        .seat-btn-booked { background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.05); color: rgba(255,255,255,0.15); cursor: not-allowed; }

        /* ─── REVIEWS MODULE ─── */
        .reviews-section { display: flex; flex-direction: column; gap: 24px; }

        .reviews-overview { display: flex; gap: 32px; align-items: flex-start; padding-bottom: 24px; border-bottom: 1px solid rgba(255,255,255,0.05); flex-wrap: wrap; }

        .avg-score-block { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 80px; }
        .avg-number { font-size: 3rem; font-family: var(--font-display); font-weight: 800; color: #facc15; line-height: 1; }
        .avg-stars { display: flex; gap: 2px; }
        .avg-count { font-size: 0.75rem; color: hsl(var(--text-muted)); }

        .distribution-bars { flex: 1; display: flex; flex-direction: column; gap: 8px; min-width: 160px; }
        .dist-row { display: flex; align-items: center; gap: 8px; }
        .dist-label { font-size: 0.75rem; font-weight: 700; color: hsl(var(--text-secondary)); width: 22px; }
        .dist-track { flex: 1; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden; }
        .dist-fill { height: 100%; border-radius: 3px; transition: width 1s ease-out; }
        .dist-count { font-size: 0.7rem; color: hsl(var(--text-muted)); width: 16px; text-align: right; }

        /* No reviews placeholder */
        .no-reviews-placeholder { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 20px; color: hsl(var(--text-muted)); font-size: 0.9rem; }
        .empty-star-icon { color: rgba(250, 204, 21, 0.2); }

        /* Review form */
        .review-form { display: flex; flex-direction: column; gap: 16px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 20px; border-radius: 12px; }
        .review-form-title { font-size: 1rem; font-weight: 700; color: white; }

        .star-picker-row { display: flex; align-items: center; gap: 8px; }
        .star-icon { transition: transform 0.15s ease, color 0.15s ease; }
        .star-filled { color: #facc15; fill: #facc15; }
        .star-half { color: #facc15; fill: none; }
        .star-empty { color: rgba(250,204,21,0.25); fill: none; }
        .star-interactive { cursor: pointer; }
        .star-interactive:hover { transform: scale(1.2); }

        .selected-rating-label { font-size: 0.85rem; font-weight: 700; color: #facc15; margin-left: 6px; }

        .review-textarea { width: 100%; resize: none; font-family: inherit; line-height: 1.5; }
        .review-submit-btn { align-self: flex-end; }
        .btn-disabled { opacity: 0.4; cursor: not-allowed; pointer-events: none; box-shadow: none; }

        .review-submitted-msg { display: flex; align-items: center; gap: 8px; color: hsl(var(--color-green)); font-weight: 600; font-size: 0.9rem; background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.2); padding: 10px 14px; border-radius: 8px; }
        .check-icon { color: hsl(var(--color-green)); }

        .review-auth-prompt { display: flex; align-items: center; gap: 8px; color: hsl(var(--text-secondary)); font-size: 0.9rem; padding: 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 8px; }
        .review-auth-prompt strong { color: hsl(var(--color-cyan)); }

        /* Review feed */
        .reviews-feed { display: flex; flex-direction: column; gap: 16px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 20px; }
        .review-card { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); padding: 16px; border-radius: 12px; transition: var(--transition-smooth); }
        .review-card:hover { border-color: rgba(255,255,255,0.08); }

        .review-header-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
        .reviewer-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, hsl(var(--color-violet)), hsl(var(--color-cyan))); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; color: white; flex-shrink: 0; }
        .reviewer-meta { display: flex; flex-direction: column; flex: 1; }
        .reviewer-name { font-size: 0.9rem; font-weight: 700; color: white; }
        .review-date { font-size: 0.7rem; color: hsl(var(--text-muted)); }
        .review-stars-display { display: flex; gap: 2px; margin-left: auto; }
        .review-delete-btn { margin-left: 8px; color: hsl(var(--text-muted)); cursor: pointer; transition: var(--transition-smooth); }
        .review-delete-btn:hover { color: #ef4444; }
        .review-comment { font-size: 0.875rem; color: hsl(var(--text-secondary)); line-height: 1.6; }

        /* FAQ */
        .faq-list { display: flex; flex-direction: column; gap: 12px; }
        .faq-item { border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 12px; }
        .faq-question { width: 100%; text-align: left; display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 0.95rem; color: white; cursor: pointer; padding: 8px 0; transition: var(--transition-smooth); }
        .faq-question:hover { color: hsl(var(--color-cyan)); }
        .faq-q-icon { color: hsl(var(--color-cyan)); }
        .faq-answer { padding: 8px 12px 8px 28px; font-size: 0.9rem; color: hsl(var(--text-secondary)); line-height: 1.6; }

        /* SIDEBAR */
        .sidebar-card { padding: 24px; border-radius: var(--border-radius-lg); display: flex; flex-direction: column; gap: 20px; position: sticky; top: 100px; }
        .sidebar-heading { font-size: 1.15rem; color: white; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 12px; }
        .sidebar-details-list { display: flex; flex-direction: column; gap: 16px; }
        .sidebar-detail-row { display: flex; gap: 12px; align-items: flex-start; }
        .sidebar-icon { color: hsl(var(--color-cyan)); margin-top: 2px; flex-shrink: 0; }
        .row-title { font-size: 0.75rem; color: hsl(var(--text-muted)); text-transform: uppercase; font-weight: 700; }
        .row-subtitle { font-size: 0.9rem; color: white; font-weight: 600; }
        .booking-summary-box { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 16px; border-radius: 12px; }
        .summary-placeholder { font-size: 0.85rem; color: hsl(var(--text-muted)); line-height: 1.5; }
        .summary-title-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; color: hsl(var(--text-secondary)); margin-bottom: 8px; }
        .selected-seats-badge { background: hsl(var(--color-pink)/0.15); border: 1px solid hsl(var(--color-pink)/0.3); color: hsl(var(--color-pink)); font-weight: 700; font-size: 0.75rem; padding: 2px 8px; border-radius: 4px; }
        .summary-price-row { display: flex; justify-content: space-between; align-items: center; font-weight: 700; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 8px; }
        .summary-grand-total { font-size: 1.35rem; font-family: var(--font-display); color: white; }
        .sidebar-book-btn { width: 100%; justify-content: center; padding: 14px 20px; }
      `}</style>
    </div>
  );
}
