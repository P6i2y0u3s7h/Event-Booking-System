import React from 'react';
import { Search, MapPin, Calendar, Compass, Sparkles } from 'lucide-react';

export default function Hero({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  selectedDate,
  setSelectedDate,
  locations = []
}) {
  const categories = [
    { id: 'all', label: 'All Events', icon: Compass },
    { id: 'music', label: 'Music & Concerts', icon: Sparkles },
    { id: 'tech', label: 'Tech & Gaming', icon: Sparkles },
    { id: 'comedy', label: 'Comedy Shows', icon: Sparkles },
    { id: 'sports', label: 'Sports & Wellness', icon: Sparkles },
    { id: 'art', label: 'Art & Theatre', icon: Sparkles }
  ];

  return (
    <div className="hero-section">
      {/* Decorative Orbs */}
      <div className="orb-glow orb-violet"></div>
      <div className="orb-glow orb-pink"></div>
      <div className="orb-glow orb-cyan"></div>

      <div className="hero-content">
        <div className="hero-header animate-fade-in">
          <div className="hero-tag">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Discover Unforgettable Moments</span>
          </div>
          <h1 className="hero-title">
            Unlock the Best <span className="title-gradient">Live Experiences</span> Near You
          </h1>
          <p className="hero-subtitle">
            Secure premium tickets to concerts, festivals, tech workshops, and stand-up shows instantly. 
            Your gateway to the vibe starts here.
          </p>
        </div>

        {/* SEARCH BAR CONSOLE */}
        <div className="search-console-wrapper glass-panel-elevated animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="search-input-group">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search by event title, artist, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="console-input"
            />
          </div>

          <div className="console-divider"></div>

          <div className="search-input-group">
            <MapPin className="search-icon" size={20} />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="console-select"
            >
              <option value="all">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="console-divider"></div>

          <div className="search-input-group">
            <Calendar className="search-icon" size={20} />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="console-date"
            />
            {selectedDate && (
              <button className="clear-date-btn" onClick={() => setSelectedDate('')}>Reset</button>
            )}
          </div>
        </div>

        {/* CATEGORY FILTER PILLS */}
        <div className="category-scroller animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`category-pill ${isActive ? 'category-pill-active' : ''}`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding: 60px 0 40px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          overflow: visible;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 900px;
        }

        .hero-header {
          margin-bottom: 40px;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 30px;
          color: hsl(var(--color-violet));
          font-weight: 700;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 20px;
        }

        .sparkle-icon {
          animation: spin-slow 8s linear infinite;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 16px;
          color: hsl(var(--text-primary));
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.2rem;
          }
        }

        .title-gradient {
          background: linear-gradient(135deg, hsl(var(--color-violet)), hsl(var(--color-pink)));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          position: relative;
        }

        .title-gradient::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, hsl(var(--color-violet)), hsl(var(--color-pink)));
          border-radius: 2px;
          opacity: 0.5;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: hsl(var(--text-secondary));
          line-height: 1.6;
          max-width: 700px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .hero-subtitle {
            font-size: 1rem;
          }
        }

        /* SEARCH CONSOLE */
        .search-console-wrapper {
          display: grid;
          grid-template-columns: 1.8fr 1px 1fr 1px 1fr;
          align-items: center;
          padding: 10px 20px;
          border-radius: 24px;
          background: rgba(19, 22, 43, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), var(--glow-violet);
          margin-bottom: 40px;
          text-align: left;
        }

        @media (max-width: 768px) {
          .search-console-wrapper {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 16px;
            border-radius: 16px;
          }
          .console-divider {
            display: none;
          }
        }

        .search-input-group {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 8px;
          position: relative;
        }

        .search-icon {
          color: hsl(var(--color-violet));
        }

        .console-input {
          width: 100%;
          font-size: 0.95rem;
          font-weight: 500;
          color: white;
        }

        .console-input::placeholder {
          color: hsl(var(--text-muted));
        }

        .console-select {
          width: 100%;
          font-size: 0.95rem;
          font-weight: 600;
          color: white;
          cursor: pointer;
          background: transparent;
          border: none;
        }

        .console-select option {
          background-color: hsl(var(--bg-surface-elevated));
          color: white;
        }

        .console-date {
          width: 100%;
          font-size: 0.95rem;
          font-weight: 600;
          color: white;
          cursor: pointer;
        }

        .console-date::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }

        .clear-date-btn {
          font-size: 0.75rem;
          padding: 2px 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          cursor: pointer;
        }

        .clear-date-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .console-divider {
          height: 30px;
          width: 1px;
          background: rgba(255, 255, 255, 0.08);
        }

        /* CATEGORY SCROLLER */
        .category-scroller {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
        }

        .category-pill {
          padding: 10px 20px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: hsl(var(--text-secondary));
          border-radius: 30px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: var(--transition-bounce);
        }

        .category-pill:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(139, 92, 246, 0.3);
          color: white;
          transform: translateY(-2px);
        }

        .category-pill-active {
          background: linear-gradient(135deg, hsl(var(--color-violet) / 0.15), hsl(var(--color-pink) / 0.15));
          border-color: hsl(var(--color-violet));
          color: white;
          box-shadow: var(--glow-violet);
        }
      `}</style>
    </div>
  );
}
