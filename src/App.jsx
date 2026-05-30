import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EventCard from './components/EventCard';
import EventDetail from './components/EventDetail';
import CheckoutModal from './components/CheckoutModal';
import UserDashboard from './components/UserDashboard';
import CreatorDashboard from './components/CreatorDashboard';
import AuthPortal from './components/AuthPortal';
import { Calendar, AlertCircle, CheckCircle, Flame } from 'lucide-react';

// Default Premium Seed Data
const DEFAULT_EVENTS = [
  {
    id: 'EVT-1001',
    title: 'Aetheric Pulse: Neon Music Festival',
    category: 'music',
    date: '2026-06-15',
    time: '20:00',
    location: 'San Francisco, CA',
    price: 89,
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
    description: 'Immerse yourself in a state-of-the-art cyberpunk music experience featuring floating volumetric holographic arrays, laser tunnels, and direct sub-bass waves from legendary synthwave producers.',
    organizer: 'VibePass Productions',
    speakers: ['Eric Prydz', 'Deadmau5', 'Lorn'],
    totalSeats: 200,
    bookedSeats: 154
  },
  {
    id: 'EVT-1002',
    title: 'Convergence: Tech Summit & AI Expo',
    category: 'tech',
    date: '2026-07-02',
    time: '09:00',
    location: 'Silicon Valley, CA',
    price: 149,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    description: 'Interact with the leading frontiers in AI development, robotics, and immersive next-gen gaming engines. Features live developer hands-on modules and venture capitalist panels.',
    organizer: 'NextGen Innovators',
    speakers: ['Jensen Huang', 'Sam Altman', 'Demis Hassabis'],
    totalSeats: 120,
    bookedSeats: 42
  },
  {
    id: 'EVT-1003',
    title: 'Late Night Stand-Up: The Comedy Lounge',
    category: 'comedy',
    date: '2026-06-20',
    time: '21:30',
    location: 'Los Angeles, CA',
    price: 45,
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&auto=format&fit=crop&q=80',
    description: 'Prepare for side-splitting humor and sharp witty improvisations at the famous Comedy Lounge. Features top Netflix stars and guest comedians.',
    organizer: 'LA Jokes Hub',
    speakers: ['Andrew Schulz', 'Taylor Tomlinson', 'Shane Gillis'],
    totalSeats: 80,
    bookedSeats: 68
  },
  {
    id: 'EVT-1004',
    title: 'Immersive Dreamscapes: Generative Art Exhibit',
    category: 'art',
    date: '2026-08-10',
    time: '11:00',
    location: 'New York, NY',
    price: 35,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
    description: 'A multi-sensory exhibition that pushes the boundaries of physical canvas and digital projection. Walk through dynamic 3D halls that morph with generative neural network systems.',
    organizer: 'New York Digital Collective',
    speakers: ['Refik Anadol', 'Beeple', 'TeamLab'],
    totalSeats: 150,
    bookedSeats: 102
  }
];

export default function App() {
  // ── Global States (Loaded from Local Storage if present) ──
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('vibepass_events');
    return saved ? JSON.parse(saved) : DEFAULT_EVENTS;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('vibepass_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedEventIds, setSavedEventIds] = useState(() => {
    const saved = localStorage.getItem('vibepass_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // ── Auth State ──
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('vibepass_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [showAuth, setShowAuth] = useState(false);

  // ── Notification State ──
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('vibepass_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  // ── Routing State ──
  const [view, setView] = useState('home'); // 'home' | 'detail' | 'dashboard' | 'creator'
  const [selectedEventId, setSelectedEventId] = useState(null);

  // ── Filters State ──
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');

  // ── Checkout State ──
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutSeats, setCheckoutSeats] = useState([]);
  const [checkoutSubtotal, setCheckoutSubtotal] = useState(0);

  // ── Toast State ──
  const [toast, setToast] = useState(null);

  // ── Sync to local storage ──
  useEffect(() => {
    localStorage.setItem('vibepass_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('vibepass_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('vibepass_bookmarks', JSON.stringify(savedEventIds));
  }, [savedEventIds]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('vibepass_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('vibepass_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('vibepass_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // ── Toast utility ──
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // ── Notification utility ──
  const pushNotification = (text, type = 'info') => {
    const newNotif = {
      id: 'NOTIF-' + Date.now(),
      text,
      type,
      date: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 20)); // keep max 20
  };

  // ── Auth Handlers ──
  const handleAuthClick = () => setShowAuth(true);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setShowAuth(false);
    showToast(`Welcome back, ${user.name}!`, 'success');
    pushNotification(`You signed in as ${user.name} (${user.role}).`, 'success');
  };

  const handleLogout = () => {
    const name = currentUser?.name || 'User';
    setCurrentUser(null);
    // If on a protected view, go home
    if (view === 'creator') setView('home');
    showToast(`Goodbye, ${name}! See you soon.`, 'info');
    setNotifications([]);
  };

  // ── Notification Handlers ──
  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  // ── Bookmark Toggle ──
  const handleSaveToggle = (eventId) => {
    if (savedEventIds.includes(eventId)) {
      setSavedEventIds(savedEventIds.filter(id => id !== eventId));
      showToast('Event removed from saved list.', 'info');
    } else {
      setSavedEventIds([...savedEventIds, eventId]);
      showToast('Event added to bookmarks!', 'success');
      if (currentUser) {
        const evt = events.find(e => e.id === eventId);
        if (evt) pushNotification(`"${evt.title}" has been bookmarked.`, 'info');
      }
    }
  };

  // ── Add Event (Creator) ──
  const handleCreateEvent = (newEvent) => {
    setEvents([newEvent, ...events]);
    showToast('Your premium event is now live!', 'success');
    pushNotification(`New event "${newEvent.title}" is now live.`, 'success');
  };

  // ── Delete Event (Creator) ──
  const handleDeleteEvent = (eventId) => {
    const evt = events.find(e => e.id === eventId);
    setEvents(events.filter(e => e.id !== eventId));
    setBookings(bookings.filter(b => b.eventId !== eventId));
    showToast('Event has been deleted successfully.', 'info');
    if (evt) pushNotification(`Event "${evt.title}" was deleted.`, 'warning');
  };

  // ── Booking Checkout Dispatcher ──
  const handleCheckoutLaunch = (selectedSeats, subtotal) => {
    if (!currentUser) {
      setShowAuth(true);
      showToast('Please sign in to book tickets.', 'info');
      return;
    }
    setCheckoutSeats(selectedSeats);
    setCheckoutSubtotal(subtotal);
    setShowCheckout(true);
  };

  // ── Booking Confirmed ──
  const handleBookingSuccess = (newBooking) => {
    setBookings([newBooking, ...bookings]);
    setEvents(events.map(e => {
      if (e.id === newBooking.eventId) {
        return { ...e, bookedSeats: e.bookedSeats + newBooking.seats.length };
      }
      return e;
    }));
    showToast('Booking Confirmed! Check My Tickets.', 'success');
    pushNotification(
      `🎟 Booking confirmed for "${newBooking.eventTitle}" — Seats: ${newBooking.seats.join(', ')}.`,
      'success'
    );
  };

  // ── Cancel Booking ──
  const handleCancelBooking = (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    setEvents(events.map(e => {
      if (e.id === booking.eventId) {
        return { ...e, bookedSeats: Math.max(0, e.bookedSeats - booking.seats.length) };
      }
      return e;
    }));

    setBookings(bookings.filter(b => b.id !== bookingId));
    showToast('Ticket cancelled. Mock refund processed.', 'info');
    pushNotification(`Booking for "${booking.eventTitle}" was cancelled. Refund initiated.`, 'warning');
  };

  // ── Navigation handler (guards creator view) ──
  const handleViewChange = (v) => {
    if (v === 'creator' && (!currentUser || (currentUser.role !== 'organizer' && currentUser.role !== 'admin'))) {
      setShowAuth(true);
      showToast('Creator Studio requires an Organizer or Admin account.', 'info');
      return;
    }
    setView(v);
    window.scrollTo(0, 0);
  };

  // ── Extract unique locations ──
  const locations = Array.from(new Set(events.map(e => e.location)));

  // ── Filter Logic ──
  const filteredEvents = events.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || e.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || e.location === selectedLocation;
    const matchesDate = !selectedDate || e.date === selectedDate;

    return matchesSearch && matchesCategory && matchesLocation && matchesDate;
  });

  const activeEvent = events.find(e => e.id === selectedEventId);
  const savedEvents = events.filter(e => savedEventIds.includes(e.id));

  const handleViewEvent = (eventId) => {
    setSelectedEventId(eventId);
    setView('detail');
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-container">
      {/* Dynamic Ambient Background Nodes */}
      <div className="orb-glow orb-violet"></div>
      <div className="orb-glow orb-pink"></div>
      <div className="orb-glow orb-cyan"></div>

      {/* FIXED NAVBAR */}
      <Navbar
        activeView={view}
        onViewChange={handleViewChange}
        savedCount={savedEventIds.length}
        bookingsCount={bookings.length}
        currentUser={currentUser}
        onAuthClick={handleAuthClick}
        onLogout={handleLogout}
        notifications={notifications}
        onMarkNotificationsRead={handleMarkNotificationsRead}
        onClearNotifications={handleClearNotifications}
      />

      {/* AUTH PORTAL */}
      {showAuth && (
        <AuthPortal
          onClose={() => setShowAuth(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* TOAST ALERTS */}
      {toast && (
        <div className={`toast-message-wrap toast-${toast.type} animate-fade-in`}>
          {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* MAIN DYNAMIC CONTENT */}
      <main className="content-wrapper">

        {/* VIEW 1: HOME EXPLORE PAGE */}
        {view === 'home' && (
          <div className="explore-view-wrapper">
            <Hero
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              locations={locations}
            />

            <div className="section-header-explore animate-fade-in" style={{ animationDelay: '0.25s' }}>
              <div className="header-trend-title">
                <Flame className="trend-flame animate-pulse-slow" size={20} />
                <h2>Trending Live Experiences</h2>
              </div>
              <span className="results-indicator">{filteredEvents.length} events found</span>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="no-events-state glass-panel animate-fade-in">
                <h3>No Events Found</h3>
                <p>We couldn't find any events matching your specific filters. Try loosening your search criteria or resetting filters.</p>
                <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedLocation('all'); setSelectedDate(''); }} className="btn-secondary">
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div className="events-grid">
                {filteredEvents.map((evt) => (
                  <EventCard
                    key={evt.id}
                    event={evt}
                    isSaved={savedEventIds.includes(evt.id)}
                    onSaveToggle={handleSaveToggle}
                    onClick={handleViewEvent}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: EVENT DETAILS VIEW */}
        {view === 'detail' && activeEvent && (
          <EventDetail
            event={activeEvent}
            onBack={() => setView('home')}
            onBookClick={handleCheckoutLaunch}
          />
        )}

        {/* VIEW 3: USER MY BOOKINGS DASHBOARD */}
        {view === 'dashboard' && (
          <UserDashboard
            currentUser={currentUser}
            bookings={bookings}
            savedEvents={savedEvents}
            events={events}
            onCancelBooking={handleCancelBooking}
            onSaveToggle={handleSaveToggle}
            onViewEvent={handleViewEvent}
            onNavigateHome={() => setView('home')}
            onAuthClick={handleAuthClick}
          />
        )}

        {/* VIEW 4: CREATOR STUDIO */}
        {view === 'creator' && (
          <CreatorDashboard
            events={events}
            currentUser={currentUser}
            onCreateEvent={handleCreateEvent}
            onDeleteEvent={handleDeleteEvent}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="vibepass-footer">
        <div className="footer-container">
          <p>© 2026 VibePass Technologies. All Rights Reserved. Built with React & Glassmorphism.</p>
          <div className="footer-links">
            <span>Terms of Service</span> • <span>Privacy Policy</span> • <span>Developer Sandbox</span>
          </div>
        </div>
      </footer>

      {/* CHECKOUT MODAL OVERLAY */}
      {showCheckout && activeEvent && (
        <CheckoutModal
          event={activeEvent}
          selectedSeats={checkoutSeats}
          subtotal={checkoutSubtotal}
          currentUser={currentUser}
          onClose={() => setShowCheckout(false)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}

      <style>{`
        /* GLOBAL LAYOUT CLASSES */
        .explore-view-wrapper {
          display: flex;
          flex-direction: column;
        }

        .section-header-explore {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 30px;
          margin-bottom: 24px;
        }

        .header-trend-title {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .header-trend-title h2 {
          font-size: 1.4rem;
          color: white;
        }

        .trend-flame {
          color: hsl(var(--color-pink));
        }

        .results-indicator {
          font-size: 0.85rem;
          font-weight: 600;
          color: hsl(var(--text-muted));
        }

        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }

        .no-events-state {
          padding: 60px 40px;
          text-align: center;
          max-width: 500px;
          margin: 40px auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .no-events-state h3 {
          font-size: 1.3rem;
          color: white;
        }

        .no-events-state p {
          font-size: 0.9rem;
          color: hsl(var(--text-secondary));
          line-height: 1.6;
        }

        /* TOAST SYSTEM */
        .toast-message-wrap {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 500;
          padding: 14px 24px;
          border-radius: 12px;
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          font-weight: 700;
          font-size: 0.9rem;
        }

        .toast-success {
          background: rgba(34, 197, 94, 0.15);
          border: 1px solid rgba(34, 197, 94, 0.3);
          color: #22c55e;
          box-shadow: 0 0 20px rgba(34, 197, 94, 0.1);
        }

        .toast-info {
          background: rgba(6, 182, 212, 0.15);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: hsl(var(--color-cyan));
          box-shadow: var(--glow-cyan);
        }

        /* FOOTER */
        .vibepass-footer {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 30px 24px;
          background: rgba(11, 13, 25, 0.85);
          margin-top: 60px;
        }

        .footer-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          font-size: 0.8rem;
          color: hsl(var(--text-muted));
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .footer-container {
            flex-direction: column;
            text-align: center;
          }
        }

        .footer-links span {
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .footer-links span:hover {
          color: white;
        }
      `}</style>
    </div>
  );
}
