import React from 'react';
import { Calendar, MapPin, Heart, ChevronRight, Star } from 'lucide-react';

export default function EventCard({ event, isSaved, onSaveToggle, onClick, reviews = [] }) {
  const {
    id,
    title,
    category,
    date,
    time,
    location,
    price,
    image,
    totalSeats,
    bookedSeats
  } = event;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const seatsLeft = totalSeats - bookedSeats;
  const fillPercentage = Math.round((bookedSeats / totalSeats) * 100);

  // Compute avg rating from reviews for this event
  const eventReviews = reviews.filter(r => r.eventId === id);
  const avgRating = eventReviews.length > 0
    ? (eventReviews.reduce((s, r) => s + r.rating, 0) / eventReviews.length).toFixed(1)
    : null;

  const getCategoryBadgeClass = (cat) => {
    switch (cat) {
      case 'music': return 'badge-violet';
      case 'tech': return 'badge-cyan';
      case 'sports': return 'badge-green';
      case 'comedy': return 'badge-warning';
      default: return 'badge-cyan';
    }
  };

  const handleSaveClick = (e) => {
    e.stopPropagation();
    onSaveToggle(id);
  };

  return (
    <div className="glass-card event-card animate-fade-in" onClick={() => onClick(id)}>
      {/* IMAGE BANNER */}
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-img" />
        <div className="card-gradient-overlay"></div>

        <div className="card-badge-row">
          <div className="badge-left-stack">
            <span className={`badge-glow ${getCategoryBadgeClass(category)}`}>{category}</span>
            {avgRating && (
              <span className="rating-chip">
                <Star size={10} className="star-chip-icon" />
                <span>{avgRating}</span>
                <span className="review-chip-count">({eventReviews.length})</span>
              </span>
            )}
          </div>
          <button
            onClick={handleSaveClick}
            className={`card-bookmark-btn ${isSaved ? 'bookmark-active' : ''}`}
            aria-label={isSaved ? 'Remove from saved' : 'Save event'}
          >
            <Heart size={16} className={isSaved ? 'heart-filled' : ''} />
          </button>
        </div>

        <div className="card-price-tag">
          <span className="price-label">Tickets from</span>
          <span className="price-val">${price}</span>
        </div>
      </div>

      {/* CARD BODY */}
      <div className="card-body">
        <h3 className="card-title">{title}</h3>

        <div className="card-details">
          <div className="detail-item">
            <Calendar size={14} className="detail-icon" />
            <span>{formattedDate} • {time}</span>
          </div>
          <div className="detail-item">
            <MapPin size={14} className="detail-icon" />
            <span>{location}</span>
          </div>
        </div>

        {/* SEAT FILL METER */}
        <div className="seat-status-container">
          <div className="seat-status-text">
            <span>{fillPercentage}% filled</span>
            {seatsLeft <= 15 ? (
              <span className="low-seats-badge">Only {seatsLeft} left!</span>
            ) : (
              <span className="seats-count">{seatsLeft} seats left</span>
            )}
          </div>
          <div className="meter-bar-track">
            <div
              className={`meter-bar-fill ${fillPercentage > 85 ? 'fill-critical' : fillPercentage > 50 ? 'fill-medium' : ''}`}
              style={{ width: `${fillPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className="card-footer">
          <span className="action-text">View Details</span>
          <ChevronRight size={16} className="arrow-icon" />
        </div>
      </div>

      <style>{`
        .event-card {
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .card-image-wrapper {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .event-card:hover .card-img { transform: scale(1.1); }

        .card-gradient-overlay {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(13,16,30,0.95) 100%);
        }

        .card-badge-row {
          position: absolute;
          top: 16px; left: 16px; right: 16px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          z-index: 2;
        }

        .badge-left-stack {
          display: flex;
          flex-direction: column;
          gap: 5px;
          align-items: flex-start;
        }

        /* Star rating chip */
        .rating-chip {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 3px 8px;
          background: rgba(250, 204, 21, 0.15);
          border: 1px solid rgba(250, 204, 21, 0.35);
          border-radius: 20px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #facc15;
        }

        .star-chip-icon { fill: #facc15; color: #facc15; }

        .review-chip-count {
          color: rgba(250, 204, 21, 0.65);
          font-weight: 500;
        }

        .card-bookmark-btn {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: rgba(13,16,30,0.6);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: var(--transition-bounce);
          backdrop-filter: blur(4px);
        }

        .card-bookmark-btn:hover { background: rgba(255,255,255,0.15); transform: scale(1.1); }
        .bookmark-active { color: hsl(var(--color-pink)); background: rgba(236,72,153,0.15); border-color: rgba(236,72,153,0.3); }
        .heart-filled { fill: hsl(var(--color-pink)); }

        .card-price-tag {
          position: absolute;
          bottom: 12px; right: 16px;
          z-index: 2;
          background: rgba(13,16,30,0.85);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 4px 10px;
          border-radius: 8px;
          display: flex; flex-direction: column; align-items: flex-end;
          backdrop-filter: blur(4px);
        }

        .price-label { font-size: 0.65rem; color: hsl(var(--text-muted)); text-transform: uppercase; font-weight: 700; }
        .price-val { font-size: 1.1rem; font-weight: 800; font-family: var(--font-display); color: white; }

        .card-body { padding: 20px; display: flex; flex-direction: column; flex: 1; }

        .card-title {
          font-size: 1.25rem; font-weight: 700; margin-bottom: 12px; color: white;
          line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2;
          -webkit-box-orient: vertical; overflow: hidden; min-height: 2.6rem;
        }

        .card-details { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
        .detail-item { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: hsl(var(--text-secondary)); }
        .detail-icon { color: hsl(var(--color-violet)); }

        .seat-status-container { margin-bottom: 20px; margin-top: auto; }
        .seat-status-text { display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 600; color: hsl(var(--text-secondary)); margin-bottom: 6px; }
        .seats-count { color: hsl(var(--text-muted)); }
        .low-seats-badge { color: hsl(var(--color-pink)); font-weight: 700; }
        .meter-bar-track { height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden; }
        .meter-bar-fill { height: 100%; background: linear-gradient(90deg, hsl(var(--color-cyan)), hsl(var(--color-violet))); border-radius: 3px; transition: width 0.8s ease-out; }
        .fill-medium { background: linear-gradient(90deg, hsl(var(--color-violet)), hsl(var(--color-pink))); }
        .fill-critical { background: linear-gradient(90deg, hsl(var(--color-pink)), #ef4444); }

        .card-footer {
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 12px;
          display: flex; align-items: center; justify-content: space-between;
          color: hsl(var(--color-violet)); font-weight: 700; font-size: 0.85rem;
          text-transform: uppercase; letter-spacing: 0.05em;
          transition: var(--transition-smooth);
        }

        .event-card:hover .card-footer { color: hsl(var(--color-pink)); }
        .arrow-icon { transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); }
        .event-card:hover .arrow-icon { transform: translateX(4px); }
      `}</style>
    </div>
  );
}
