import React, { useState } from 'react';
import { X, User, Mail, Phone, CreditCard, Calendar, ShieldCheck, CheckCircle2, Download, ExternalLink } from 'lucide-react';

export default function CheckoutModal({ event, selectedSeats, subtotal, onClose, onBookingSuccess }) {
  const [step, setStep] = useState(1); // 1: Attendee details, 2: Payment, 3: Success ticket
  
  // Attendee Form State
  const [name, setName] = useState('Monu P.');
  const [email, setEmail] = useState('monup@skillorbit.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [formErrors, setFormErrors] = useState({});

  // Payment Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('MONU P');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false); // For 3D card flip on CVV focus
  const [isPaying, setIsPaying] = useState(false);

  const validateStep1 = () => {
    const errors = {};
    if (!name.trim()) errors.name = 'Full name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errors.email = 'Valid email is required';
    if (!phone.trim()) errors.phone = 'Phone number is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleCardNumberChange = (e) => {
    // Format card number with spaces every 4 digits
    let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = val.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || '';
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(val);
    }
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length >= 2) {
      setCardExpiry(val.slice(0, 2) + '/' + val.slice(2, 4));
    } else {
      setCardExpiry(val);
    }
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCvv) return;

    setIsPaying(true);
    // Simulate premium payment gateway authorization
    setTimeout(() => {
      setIsPaying(false);
      setStep(3);
      
      // Store in App state
      const ticketId = 'TKT-' + Math.floor(100000 + Math.random() * 900000);
      onBookingSuccess({
        id: ticketId,
        eventId: event.id,
        eventTitle: event.title,
        eventImage: event.image,
        eventDate: event.date,
        eventTime: event.time,
        eventLocation: event.location,
        seats: selectedSeats.map(s => s.code),
        price: subtotal,
        attendee: { name, email, phone },
        bookedAt: new Date().toISOString()
      });
    }, 2000);
  };

  // Generate blocky QR segments
  const qrGrid = Array.from({ length: 9 }).map((_, rIdx) => 
    Array.from({ length: 9 }).map((_, cIdx) => 
      (rIdx + cIdx) % 2 === 0 || (rIdx < 3 && cIdx < 3) || (rIdx > 5 && cIdx < 3) || (rIdx < 3 && cIdx > 5)
    )
  );

  return (
    <div className="checkout-overlay">
      <div className="checkout-wrapper glass-panel-elevated animate-fade-in">
        
        {/* MODAL HEADER */}
        <div className="modal-header">
          <div className="modal-title-row">
            <span className="step-count">Step {step} of 3</span>
            <h3 className="modal-heading">
              {step === 1 && "Attendee Information"}
              {step === 2 && "Payment Method"}
              {step === 3 && "Booking Confirmed!"}
            </h3>
          </div>
          {step !== 3 && (
            <button onClick={onClose} className="close-btn" aria-label="Close modal">
              <X size={20} />
            </button>
          )}
        </div>

        {/* STEP 1: FORM */}
        {step === 1 && (
          <div className="step-container">
            <div className="summary-banner-glass">
              <img src={event.image} alt={event.title} className="summary-banner-img" />
              <div className="summary-banner-details">
                <h4>{event.title}</h4>
                <p>{selectedSeats.length} Tickets Reserved ({selectedSeats.map(s => s.code).join(', ')})</p>
              </div>
            </div>

            <div className="form-group-row">
              <div className="form-field">
                <label className="field-label">Full Name</label>
                <div className="input-wrap">
                  <User size={16} className="input-icon" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="glass-input modal-input"
                    placeholder="John Doe"
                  />
                </div>
                {formErrors.name && <span className="error-text">{formErrors.name}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">Email Address</label>
                <div className="input-wrap">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-input modal-input"
                    placeholder="john@example.com"
                  />
                </div>
                {formErrors.email && <span className="error-text">{formErrors.email}</span>}
              </div>

              <div className="form-field">
                <label className="field-label">Phone Number</label>
                <div className="input-wrap">
                  <Phone size={16} className="input-icon" />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="glass-input modal-input"
                    placeholder="+1 234 567 890"
                  />
                </div>
                {formErrors.phone && <span className="error-text">{formErrors.phone}</span>}
              </div>
            </div>

            <div className="modal-actions-row">
              <div className="modal-pricing-sum">
                <span className="price-desc">Total Amount:</span>
                <span className="price-amount">${subtotal}</span>
              </div>
              <button onClick={handleNextStep} className="btn-primary">
                <span>Continue to payment</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PAYMENT WITH 3D CARD */}
        {step === 2 && (
          <div className="step-container">
            {/* 3D CREDIT CARD CONTAINER */}
            <div className="credit-card-scene">
              <div className={`credit-card-box ${isFlipped ? 'is-card-flipped' : ''}`}>
                
                {/* CARD FRONT */}
                <div className="card-side card-front">
                  <div className="card-glow-bg"></div>
                  <div className="card-header-row">
                    <CreditCard size={32} className="card-chip" />
                    <span className="card-logo-style">VISA</span>
                  </div>
                  
                  <div className="card-number-display">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>

                  <div className="card-footer-row">
                    <div>
                      <div className="card-lbl">Cardholder</div>
                      <div className="card-val">{cardName || 'MONU P'}</div>
                    </div>
                    <div>
                      <div className="card-lbl">Expires</div>
                      <div className="card-val">{cardExpiry || 'MM/YY'}</div>
                    </div>
                  </div>
                </div>

                {/* CARD BACK */}
                <div className="card-side card-back">
                  <div className="card-mag-strip"></div>
                  <div className="card-sig-line">
                    <span className="card-back-logo">VISA</span>
                    <div className="cvv-display">{cardCvv || '•••'}</div>
                  </div>
                  <p className="card-disclaimer">This card is simulated in glassmorphism. Transactions are secure mock simulations.</p>
                </div>
                
              </div>
            </div>

            {/* FORM */}
            <form onSubmit={handlePay} className="payment-form">
              <div className="form-field">
                <label className="field-label">Card Number</label>
                <input
                  type="text"
                  maxLength="19"
                  placeholder="4111 2222 3333 4444"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="glass-input modal-input"
                  required
                />
              </div>

              <div className="form-field">
                <label className="field-label">Cardholder Name</label>
                <input
                  type="text"
                  placeholder="MONU P"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  className="glass-input modal-input"
                  required
                />
              </div>

              <div className="payment-grid-2">
                <div className="form-field">
                  <label className="field-label">Expiry Date</label>
                  <input
                    type="text"
                    maxLength="5"
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={handleExpiryChange}
                    className="glass-input modal-input"
                    required
                  />
                </div>

                <div className="form-field">
                  <label className="field-label">CVV Code</label>
                  <input
                    type="password"
                    maxLength="3"
                    placeholder="•••"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                    onFocus={() => setIsFlipped(true)}
                    onBlur={() => setIsFlipped(false)}
                    className="glass-input modal-input"
                    required
                  />
                </div>
              </div>

              <div className="payment-safety-tag">
                <ShieldCheck size={16} className="safety-icon" />
                <span>Simulated Secure Sandbox Gateway</span>
              </div>

              <div className="modal-actions-row">
                <button type="button" onClick={() => setStep(1)} className="btn-secondary">
                  <span>Back</span>
                </button>
                
                <button type="submit" disabled={isPaying} className="btn-primary pay-btn">
                  <span>{isPaying ? 'Processing...' : `Pay $${subtotal}`}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: CONFIRMED SUCCESS TICKET */}
        {step === 3 && (
          <div className="step-container alignment-center">
            <div className="success-pulse-bubble">
              <CheckCircle2 size={48} className="success-check-icon animate-pulse-slow" />
            </div>
            
            <h2 className="success-congrats">Tickets Confirmed!</h2>
            <p className="success-subtext">Your booking was processed. We sent copies of your passes to <strong>{email}</strong>.</p>
            
            {/* TICKET PASS */}
            <div className="premium-ticket-pass animate-fade-in">
              <div className="ticket-body">
                <div className="ticket-cutout cutout-left"></div>
                <div className="ticket-cutout cutout-right"></div>
                
                <div className="ticket-main-info">
                  <h4 className="ticket-event-title">{event.title}</h4>
                  
                  <div className="ticket-flex-row">
                    <div>
                      <div className="ticket-label">Seats</div>
                      <div className="ticket-value">{selectedSeats.map(s => s.code).join(', ')}</div>
                    </div>
                    <div>
                      <div className="ticket-label">Gate / Entry</div>
                      <div className="ticket-value">VIP Deck A</div>
                    </div>
                  </div>

                  <div className="ticket-flex-row">
                    <div>
                      <div className="ticket-label">Date</div>
                      <div className="ticket-value">
                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>
                    <div>
                      <div className="ticket-label">Time</div>
                      <div className="ticket-value">{event.time}</div>
                    </div>
                  </div>
                </div>

                <div className="ticket-bar-divider"></div>

                {/* Simulated Neon Block QR Code */}
                <div className="ticket-qr-area">
                  <div className="simulated-qr">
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
                  <span className="qr-ticket-id">PASSID-{Math.floor(1000000 + Math.random() * 9000000)}</span>
                </div>
              </div>
            </div>

            <div className="success-actions">
              <button onClick={onClose} className="btn-secondary">
                <span>Go to Explore</span>
              </button>
              
              <button
                onClick={() => {
                  alert("Simulating ticket PDF download! Check your downloads folder.");
                }}
                className="btn-primary"
              >
                <Download size={18} />
                <span>Download Pass</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .checkout-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(11, 13, 25, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 150;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .checkout-wrapper {
          width: 100%;
          max-width: 520px;
          background: rgba(20, 24, 46, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-lg);
          padding: 30px;
          box-shadow: var(--shadow-premium), var(--glow-violet);
          position: relative;
        }

        @media (max-width: 576px) {
          .checkout-wrapper {
            padding: 20px;
          }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 16px;
        }

        .step-count {
          font-size: 0.75rem;
          color: hsl(var(--color-pink));
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .modal-heading {
          font-size: 1.3rem;
          font-weight: 700;
          color: white;
          margin-top: 4px;
        }

        .close-btn {
          color: hsl(var(--text-muted));
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .close-btn:hover {
          color: white;
        }

        .step-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .summary-banner-glass {
          display: flex;
          gap: 12px;
          align-items: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 10px;
          border-radius: 12px;
        }

        .summary-banner-img {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: 8px;
        }

        .summary-banner-details h4 {
          font-size: 0.95rem;
          color: white;
        }

        .summary-banner-details p {
          font-size: 0.75rem;
          color: hsl(var(--text-secondary));
        }

        /* FORM FIELD */
        .form-group-row {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field-label {
          font-size: 0.8rem;
          font-weight: 700;
          color: hsl(var(--text-secondary));
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .input-wrap {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: hsl(var(--color-violet));
        }

        .modal-input {
          width: 100%;
          padding-left: 44px;
        }

        .error-text {
          font-size: 0.75rem;
          color: hsl(var(--color-pink));
          font-weight: 600;
        }

        /* ACTIONS */
        .modal-actions-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 20px;
          margin-top: 10px;
        }

        .modal-pricing-sum {
          display: flex;
          flex-direction: column;
        }

        .price-desc {
          font-size: 0.75rem;
          color: hsl(var(--text-muted));
        }

        .price-amount {
          font-size: 1.5rem;
          font-family: var(--font-display);
          font-weight: 800;
          color: white;
        }

        /* --- 3D CREDIT CARD SIMULATOR --- */
        .credit-card-scene {
          width: 100%;
          height: 220px;
          perspective: 1000px;
          margin-bottom: 10px;
        }

        .credit-card-box {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .is-card-flipped {
          transform: rotateY(180deg);
        }

        .card-side {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 16px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
          overflow: hidden;
        }

        .card-front {
          background: linear-gradient(135deg, rgba(88, 28, 135, 0.9) 0%, rgba(13, 16, 30, 0.9) 100%);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .card-glow-bg {
          position: absolute;
          top: -20%;
          left: -20%;
          width: 60%;
          height: 60%;
          background: radial-gradient(circle, hsl(var(--color-pink) / 0.3) 0%, rgba(0,0,0,0) 70%);
          pointer-events: none;
        }

        .card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-chip {
          color: hsl(var(--color-cyan));
        }

        .card-logo-style {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.5rem;
          font-style: italic;
          letter-spacing: -0.05em;
          color: white;
        }

        .card-number-display {
          font-family: var(--font-display);
          font-size: 1.4rem;
          letter-spacing: 0.15em;
          color: white;
          text-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
          margin: 20px 0;
          text-align: center;
        }

        .card-footer-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .card-lbl {
          font-size: 0.65rem;
          color: hsl(var(--text-muted));
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .card-val {
          font-size: 0.85rem;
          font-weight: 600;
          color: white;
          text-transform: uppercase;
          margin-top: 2px;
        }

        .card-back {
          background: linear-gradient(135deg, rgba(13, 16, 30, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transform: rotateY(180deg);
          padding: 20px 0;
          justify-content: space-between;
        }

        .card-mag-strip {
          height: 40px;
          background: rgba(0, 0, 0, 0.8);
          width: 100%;
        }

        .card-sig-line {
          height: 36px;
          background: rgba(255, 255, 255, 0.08);
          width: 80%;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 0 12px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .card-back-logo {
          color: rgba(255, 255, 255, 0.15);
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.1rem;
          margin-right: auto;
          font-style: italic;
        }

        .cvv-display {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1rem;
          color: white;
          letter-spacing: 2px;
        }

        .card-disclaimer {
          font-size: 0.6rem;
          color: hsl(var(--text-muted));
          text-align: center;
          padding: 0 20px;
          line-height: 1.4;
        }

        /* PAYMENT FORM */
        .payment-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .payment-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .payment-safety-tag {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 0.75rem;
          font-weight: 600;
          color: hsl(var(--color-green));
          background: rgba(34, 197, 94, 0.08);
          border: 1px solid rgba(34, 197, 94, 0.15);
          padding: 6px 12px;
          border-radius: 8px;
        }

        .safety-icon {
          color: hsl(var(--color-green));
        }

        .pay-btn {
          flex: 1.5;
          justify-content: center;
        }

        /* --- CONFIRMED SUCCESS VIEW --- */
        .alignment-center {
          align-items: center;
          text-align: center;
          padding: 10px 0;
        }

        .success-pulse-bubble {
          width: 80px;
          height: 80px;
          background: rgba(34, 197, 94, 0.15);
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          box-shadow: 0 0 20px rgba(34, 197, 94, 0.2);
        }

        .success-check-icon {
          color: hsl(var(--color-green));
        }

        .success-congrats {
          font-size: 1.8rem;
          font-weight: 800;
          background: linear-gradient(135deg, #22c55e, hsl(var(--color-cyan)));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .success-subtext {
          font-size: 0.85rem;
          color: hsl(var(--text-secondary));
          line-height: 1.6;
          max-width: 360px;
        }

        /* PREMIUM TICKET PASS RENDER */
        .premium-ticket-pass {
          position: relative;
          width: 100%;
          max-width: 380px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-md);
          overflow: hidden;
          margin: 20px 0;
          box-shadow: 0 15px 30px rgba(0,0,0,0.5);
        }

        .ticket-body {
          position: relative;
          padding: 24px;
          display: flex;
          flex-direction: column;
          background: linear-gradient(180deg, rgba(20, 24, 46, 0.8) 0%, rgba(13, 16, 30, 0.9) 100%);
        }

        .ticket-cutout {
          position: absolute;
          top: 170px;
          width: 16px;
          height: 16px;
          background-color: rgb(20, 24, 46);
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.08);
          z-index: 5;
        }

        .cutout-left { left: -8px; }
        .cutout-right { right: -8px; }

        .ticket-main-info {
          text-align: left;
        }

        .ticket-event-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: white;
          line-height: 1.3;
          margin-bottom: 16px;
          background: linear-gradient(90deg, white, hsl(var(--text-secondary)));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ticket-flex-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 12px;
        }

        .ticket-label {
          font-size: 0.6rem;
          font-weight: 700;
          text-transform: uppercase;
          color: hsl(var(--text-muted));
          letter-spacing: 0.05em;
        }

        .ticket-value {
          font-size: 0.85rem;
          font-weight: 600;
          color: white;
          margin-top: 2px;
        }

        .ticket-bar-divider {
          height: 1px;
          border-top: 1px dashed rgba(255, 255, 255, 0.15);
          margin: 16px 0;
          position: relative;
        }

        /* BLOCKY NEON QR */
        .ticket-qr-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .simulated-qr {
          display: flex;
          flex-direction: column;
          gap: 3px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 10px;
          border-radius: 8px;
          box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.5);
        }

        .qr-row {
          display: flex;
          gap: 3px;
        }

        .qr-dot {
          width: 8px;
          height: 8px;
          background-color: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
        }

        .qr-dot-colored {
          background-color: hsl(var(--color-cyan));
          box-shadow: 0 0 5px hsl(var(--color-cyan) / 0.5);
        }

        .qr-ticket-id {
          font-size: 0.65rem;
          font-weight: 700;
          color: hsl(var(--text-muted));
          letter-spacing: 0.05em;
        }

        .success-actions {
          display: flex;
          gap: 12px;
          width: 100%;
          justify-content: center;
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
}
