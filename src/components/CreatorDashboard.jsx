import React, { useState } from 'react';
import { Plus, Trash2, Calendar, MapPin, DollarSign, Users, Award, Image, ArrowRight, Eye, Check } from 'lucide-react';

export default function CreatorDashboard({ events = [], onCreateEvent, onDeleteEvent }) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [step, setStep] = useState(1); // 1: Info, 2: Seats & Price, 3: Banner & Lineup

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('music');
  const [location, setLocation] = useState('San Francisco, CA');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('49');
  const [capacity, setCapacity] = useState('100');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [speakersInput, setSpeakersInput] = useState('');
  const [selectedBannerIndex, setSelectedBannerIndex] = useState(0);

  // Pre-coded high-fidelity banner templates
  const bannerTemplates = [
    { url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80", label: "Neon Festival Arena" },
    { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80", label: "Cyber Convention Hall" },
    { url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80", label: "Midnight Club Bash" },
    { url: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&auto=format&fit=crop&q=80", label: "Acoustic Lounge Room" }
  ];

  // Calculate Creator Statistics
  const totalCreated = events.length;
  const totalRevenue = events.reduce((sum, e) => sum + (e.bookedSeats * e.price), 0);
  const totalBooked = events.reduce((sum, e) => sum + e.bookedSeats, 0);
  const totalSeatsAll = events.reduce((sum, e) => sum + e.totalSeats, 0);
  const avgFillRate = totalSeatsAll > 0 ? Math.round((totalBooked / totalSeatsAll) * 100) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !date || !price || !capacity) return;

    const newEvent = {
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      title,
      category,
      date,
      time,
      location,
      price: parseFloat(price),
      totalSeats: parseInt(capacity),
      bookedSeats: 0,
      image: bannerTemplates[selectedBannerIndex].url,
      description,
      organizer: "Monu P. Productions",
      speakers: speakersInput ? speakersInput.split(',').map(s => s.trim()) : []
    };

    onCreateEvent(newEvent);
    
    // Reset Form
    setTitle('');
    setCategory('music');
    setLocation('San Francisco, CA');
    setDescription('');
    setPrice('49');
    setCapacity('100');
    setDate('');
    setTime('19:00');
    setSpeakersInput('');
    setSelectedBannerIndex(0);
    
    setStep(1);
    setShowCreateModal(false);
  };

  return (
    <div className="creator-page animate-fade-in">
      
      {/* HEADER SECTION */}
      <div className="creator-header">
        <div>
          <h2>Creator Studio</h2>
          <p>Orchestrate live experiences, analyze ticket transaction dashboards, and configure seating charts.</p>
        </div>
        <button onClick={() => setShowCreateModal(true)} className="btn-primary">
          <Plus size={18} />
          <span>Launch New Event</span>
        </button>
      </div>

      {/* STATISTICS ANALYTICS CARDS */}
      <div className="stats-grid">
        <div className="stat-card glass-panel animate-fade-in">
          <div className="stat-icon-wrap icon-violet"><DollarSign size={20} /></div>
          <div>
            <span className="stat-lbl">Gross Revenue</span>
            <h3 className="stat-val">${totalRevenue}</h3>
            <span className="stat-trend trend-up">+14% vs last week</span>
          </div>
        </div>

        <div className="stat-card glass-panel animate-fade-in" style={{ animationDelay: '0.05s' }}>
          <div className="stat-icon-wrap icon-cyan"><Users size={20} /></div>
          <div>
            <span className="stat-lbl">Tickets Dispatched</span>
            <h3 className="stat-val">{totalBooked}</h3>
            <span className="stat-trend trend-up">{avgFillRate}% Average occupancy</span>
          </div>
        </div>

        <div className="stat-card glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="stat-icon-wrap icon-pink"><Award size={20} /></div>
          <div>
            <span className="stat-lbl">Active Events</span>
            <h3 className="stat-val">{totalCreated}</h3>
            <span className="stat-trend">Manage listings below</span>
          </div>
        </div>
      </div>

      {/* BEAUTIFUL NATIVE SVG LINE CHART */}
      <div className="analytics-chart-panel glass-panel">
        <div className="chart-header">
          <h3>Weekly Ticket Transaction Velocity</h3>
          <span className="chart-legend"><span className="legend-dot"></span>Dispatched Passes</span>
        </div>
        
        <div className="svg-container">
          <svg className="analytics-svg" viewBox="0 0 500 200">
            <defs>
              <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--color-cyan))" stopOpacity="0.4" />
                <stop offset="100%" stopColor="hsl(var(--color-cyan))" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* Grid Lines */}
            <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <line x1="0" y1="140" x2="500" y2="140" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            
            {/* Area Fill */}
            <path
              d="M 0,200 L 0,160 L 80,120 L 160,150 L 240,70 L 320,110 L 400,50 L 480,30 L 500,30 L 500,200 Z"
              fill="url(#chartGlow)"
            />
            {/* Trend Line */}
            <path
              d="M 0,160 L 80,120 L 160,150 L 240,70 L 320,110 L 400,50 L 480,30"
              fill="none"
              stroke="hsl(var(--color-cyan))"
              strokeWidth="3"
              strokeLinecap="round"
              className="chart-line-draw"
            />
            
            {/* Interactive Data Nodes */}
            <circle cx="80" cy="120" r="5" fill="hsl(var(--color-cyan))" stroke="white" strokeWidth="1.5" className="chart-node" />
            <circle cx="160" cy="150" r="5" fill="hsl(var(--color-cyan))" stroke="white" strokeWidth="1.5" className="chart-node" />
            <circle cx="240" cy="70" r="5" fill="hsl(var(--color-cyan))" stroke="white" strokeWidth="1.5" className="chart-node animate-pulse-slow" />
            <circle cx="320" cy="110" r="5" fill="hsl(var(--color-cyan))" stroke="white" strokeWidth="1.5" className="chart-node" />
            <circle cx="400" cy="50" r="5" fill="hsl(var(--color-cyan))" stroke="white" strokeWidth="1.5" className="chart-node" />
            <circle cx="480" cy="30" r="5" fill="hsl(var(--color-cyan))" stroke="white" strokeWidth="1.5" className="chart-node animate-pulse-slow" />
          </svg>
        </div>
        <div className="chart-labels">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
      </div>

      {/* EVENT LISTINGS MANAGEMENT */}
      <div className="listings-panel glass-panel">
        <h3 className="listings-heading">Active Created Events</h3>

        {events.length === 0 ? (
          <div className="empty-listings">
            <p>You have not published any events yet.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="listings-table">
              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Date & Time</th>
                  <th>Ticket Price</th>
                  <th>Dispatched Passes</th>
                  <th>Occupancy</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => {
                  const fillPct = Math.round((event.bookedSeats / event.totalSeats) * 100);
                  return (
                    <tr key={event.id}>
                      <td>
                        <div className="table-event-cell">
                          <img src={event.image} alt={event.title} className="table-event-img" />
                          <div>
                            <span className="table-event-title">{event.title}</span>
                            <span className="table-event-id">{event.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="table-date-cell">
                          <Calendar size={13} className="table-cell-icon" />
                          <span>{new Date(event.date).toLocaleDateString()} {event.time}</span>
                        </div>
                      </td>
                      <td className="table-price">${event.price}</td>
                      <td>{event.bookedSeats} / {event.totalSeats}</td>
                      <td>
                        <div className="table-progress-wrap">
                          <div className="table-meter-bar">
                            <div className="table-meter-fill" style={{ width: `${fillPct}%` }}></div>
                          </div>
                          <span className="table-meter-text">{fillPct}%</span>
                        </div>
                      </td>
                      <td>
                        <button
                          onClick={() => onDeleteEvent(event.id)}
                          className="table-btn-delete"
                          title="Delete Event"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CREATE EVENT WIZARD MODAL */}
      {showCreateModal && (
        <div className="wizard-overlay">
          <form onSubmit={handleSubmit} className="wizard-box glass-panel-elevated animate-fade-in">
            
            {/* WIZARD HEADER */}
            <div className="wizard-header">
              <div>
                <span className="wizard-step">Step {step} of 3</span>
                <h3>Create Premium Event</h3>
              </div>
              <button type="button" onClick={() => { setShowCreateModal(false); setStep(1); }} className="close-btn"><Trash2 size={18} /></button>
            </div>

            {/* STEP 1: GENERAL INFO */}
            {step === 1 && (
              <div className="wizard-step-pane">
                <div className="form-field">
                  <label className="field-label">Event Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cyberpunk Rave 2026"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="glass-input modal-input"
                  />
                </div>

                <div className="wizard-grid-2">
                  <div className="form-field">
                    <label className="field-label">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="glass-input modal-input"
                    >
                      <option value="music">Music & Concerts</option>
                      <option value="tech">Tech & Gaming</option>
                      <option value="comedy">Comedy Shows</option>
                      <option value="sports">Sports & Wellness</option>
                      <option value="art">Art & Theatre</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="field-label">Venue Location</label>
                    <input
                      type="text"
                      required
                      placeholder="San Francisco, CA"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="glass-input modal-input"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="field-label">Description</label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Provide a premium, comprehensive description explaining what guests will experience..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="glass-input modal-input textarea-input"
                  ></textarea>
                </div>

                <div className="wizard-actions">
                  <button type="button" onClick={() => setStep(2)} className="btn-primary wizard-next">
                    <span>Continue to pricing</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: PRICING & SEATS */}
            {step === 2 && (
              <div className="wizard-step-pane">
                <div className="wizard-grid-2">
                  <div className="form-field">
                    <label className="field-label">Ticket Base Price ($)</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="glass-input modal-input"
                    />
                  </div>

                  <div className="form-field">
                    <label className="field-label">Seat Capacity Limit</label>
                    <input
                      type="number"
                      required
                      min="10"
                      value={capacity}
                      onChange={(e) => setCapacity(e.target.value)}
                      className="glass-input modal-input"
                    />
                  </div>
                </div>

                <div className="wizard-grid-2">
                  <div className="form-field">
                    <label className="field-label">Event Date</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="glass-input modal-input"
                    />
                  </div>

                  <div className="form-field">
                    <label className="field-label">Door Opening Time</label>
                    <input
                      type="time"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="glass-input modal-input"
                    />
                  </div>
                </div>

                <div className="wizard-actions">
                  <button type="button" onClick={() => setStep(1)} className="btn-secondary">
                    <span>Back</span>
                  </button>
                  <button type="button" onClick={() => setStep(3)} className="btn-primary">
                    <span>Continue to graphic assets</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: BANNER & LINEUP */}
            {step === 3 && (
              <div className="wizard-step-pane">
                <div className="form-field">
                  <label className="field-label">Guest Star Lineup (Comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Deadmau5, Eric Prydz, Amelie Lens"
                    value={speakersInput}
                    onChange={(e) => setSpeakersInput(e.target.value)}
                    className="glass-input modal-input"
                  />
                </div>

                <div className="form-field">
                  <label className="field-label">Select Cover Graphic Banner</label>
                  <div className="banner-selectors-grid">
                    {bannerTemplates.map((bt, index) => {
                      const isSelected = selectedBannerIndex === index;
                      return (
                        <div
                          key={index}
                          onClick={() => setSelectedBannerIndex(index)}
                          className={`banner-template-card ${isSelected ? 'template-selected' : ''}`}
                        >
                          <img src={bt.url} alt={bt.label} className="template-img" />
                          <span className="template-label">{bt.label}</span>
                          {isSelected && <span className="template-check"><Check size={12} /></span>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="wizard-actions">
                  <button type="button" onClick={() => setStep(2)} className="btn-secondary">
                    <span>Back</span>
                  </button>
                  <button type="submit" className="btn-primary wizard-submit">
                    <span>Publish Event Live</span>
                  </button>
                </div>
              </div>
            )}

          </form>
        </div>
      )}

      <style>{`
        .creator-page {
          width: 100%;
        }

        .creator-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 40px;
        }

        @media (max-width: 576px) {
          .creator-header {
            flex-direction: column;
            text-align: center;
          }
        }

        .creator-header h2 {
          font-size: 1.8rem;
          color: white;
          margin-bottom: 4px;
        }

        .creator-header p {
          font-size: 0.95rem;
          color: hsl(var(--text-secondary));
        }

        /* STATS GRID */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }

        .stat-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .stat-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-violet { background: hsl(var(--color-violet) / 0.15); border: 1px solid hsl(var(--color-violet) / 0.3); color: hsl(var(--color-violet)); }
        .icon-cyan { background: hsl(var(--color-cyan) / 0.15); border: 1px solid hsl(var(--color-cyan) / 0.3); color: hsl(var(--color-cyan)); }
        .icon-pink { background: hsl(var(--color-pink) / 0.15); border: 1px solid hsl(var(--color-pink) / 0.3); color: hsl(var(--color-pink)); }

        .stat-lbl {
          font-size: 0.75rem;
          font-weight: 700;
          color: hsl(var(--text-muted));
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-val {
          font-size: 1.8rem;
          font-family: var(--font-display);
          font-weight: 800;
          color: white;
          margin-top: 2px;
        }

        .stat-trend {
          font-size: 0.75rem;
          color: hsl(var(--text-muted));
          margin-top: 4px;
          display: block;
        }

        .trend-up {
          color: hsl(var(--color-green));
          font-weight: 600;
        }

        /* SVG CHART PANEL */
        .analytics-chart-panel {
          padding: 24px;
          margin-bottom: 40px;
        }

        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .chart-header h3 {
          font-size: 1.1rem;
          color: white;
        }

        .chart-legend {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: hsl(var(--text-secondary));
        }

        .chart-legend .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: hsl(var(--color-cyan));
          box-shadow: var(--glow-cyan);
        }

        .svg-container {
          width: 100%;
          height: 180px;
          margin-top: 10px;
        }

        .analytics-svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .chart-labels {
          display: flex;
          justify-content: space-between;
          padding: 0 10px;
          margin-top: 10px;
          font-size: 0.75rem;
          font-weight: 700;
          color: hsl(var(--text-muted));
        }

        .chart-node {
          cursor: pointer;
          transition: r 0.2s ease;
        }

        .chart-node:hover {
          r: 8px;
        }

        /* LISTINGS PANEL */
        .listings-panel {
          padding: 24px;
        }

        .listings-heading {
          font-size: 1.2rem;
          margin-bottom: 20px;
          color: white;
        }

        .empty-listings {
          padding: 40px;
          text-align: center;
          color: hsl(var(--text-muted));
        }

        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }

        .listings-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .listings-table th {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: hsl(var(--text-muted));
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding: 12px 16px;
        }

        .listings-table td {
          padding: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          font-size: 0.9rem;
          color: hsl(var(--text-secondary));
        }

        .table-event-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .table-event-img {
          width: 48px;
          height: 36px;
          object-fit: cover;
          border-radius: 6px;
        }

        .table-event-title {
          display: block;
          font-weight: 700;
          color: white;
        }

        .table-event-id {
          font-family: var(--font-display);
          font-size: 0.7rem;
          color: hsl(var(--color-cyan));
        }

        .table-date-cell {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .table-cell-icon {
          color: hsl(var(--color-violet));
        }

        .table-price {
          font-weight: 700;
          color: white;
        }

        .table-progress-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100px;
        }

        .table-meter-bar {
          flex: 1;
          height: 4px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
          overflow: hidden;
        }

        .table-meter-fill {
          height: 100%;
          background: linear-gradient(90deg, hsl(var(--color-violet)), hsl(var(--color-pink)));
        }

        .table-meter-text {
          font-size: 0.75rem;
          font-weight: 700;
        }

        .table-btn-delete {
          color: hsl(var(--text-muted));
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .table-btn-delete:hover {
          color: #ef4444;
        }

        /* --- WIZARD CREATION OVERLAY --- */
        .wizard-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(11, 13, 25, 0.85);
          backdrop-filter: blur(8px);
          z-index: 150;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .wizard-box {
          width: 100%;
          max-width: 500px;
          background: rgba(20, 24, 46, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-lg);
          padding: 30px;
          box-shadow: var(--shadow-premium), var(--glow-violet);
        }

        .wizard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 16px;
        }

        .wizard-step {
          font-size: 0.75rem;
          color: hsl(var(--color-pink));
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .wizard-header h3 {
          font-size: 1.30rem;
          color: white;
          margin-top: 4px;
        }

        .wizard-step-pane {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .wizard-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .textarea-input {
          resize: none;
          font-family: inherit;
        }

        .wizard-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 20px;
          margin-top: 10px;
        }

        .wizard-actions button {
          justify-content: center;
        }

        .wizard-next {
          width: 100%;
        }

        .wizard-submit {
          flex: 1.5;
        }

        /* GRAPHICS GRID */
        .banner-selectors-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 4px;
        }

        .banner-template-card {
          position: relative;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          overflow: hidden;
          cursor: pointer;
          aspect-ratio: 16/10;
          transition: var(--transition-bounce);
        }

        .banner-template-card:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .template-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.6;
          transition: var(--transition-smooth);
        }

        .banner-template-card:hover .template-img {
          opacity: 0.8;
        }

        .template-selected {
          border-color: hsl(var(--color-pink));
          box-shadow: var(--glow-pink);
        }

        .template-selected .template-img {
          opacity: 1;
        }

        .template-label {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          background: rgba(0,0,0,0.7);
          font-size: 0.65rem;
          font-weight: 700;
          padding: 4px;
          text-align: center;
          color: white;
        }

        .template-check {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: hsl(var(--color-pink));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </div>
  );
}
