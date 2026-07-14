import { useState } from 'react';
import Amenities from '../components/Amenities';
import ReviewCard from '../components/ReviewCard';
import WeeklyMenu from '../components/WeeklyMenu';
import BookingForm from '../components/BookingForm';
import { useBooking } from '../context/BookingContext';

export default function PGDetails({ pg, onBack }) {
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const { selectedRoom, openBookingForm, showBookingForm, bookingPG } = useBooking();
  const totalAvailable = Object.values(pg.floorAvailability).reduce((s, v) => s + v, 0);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <>
    <div className="details-page">
      {/* Hero Image */}
      <div className="details-hero">
        <img src={pg.image} alt={pg.name} />
        <div className="details-hero-overlay" />

        <button className="details-back" onClick={onBack} id="back-btn">
          ← Back to listings
        </button>

        <div className="details-hero-content">
          <div className="container">
            <div className="details-meta" style={{ marginBottom: '10px' }}>
              <span style={{
                padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700,
                background: pg.gender === 'Male' ? 'rgba(59,130,246,0.8)' : pg.gender === 'Female' ? 'rgba(236,72,153,0.8)' : 'rgba(202,138,4,0.8)',
                color: 'white',
              }}>
                {pg.gender === 'Male' ? '👨' : pg.gender === 'Female' ? '👩' : '👥'} {pg.gender}
              </span>
              <span style={{ padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, background: 'rgba(245,158,11,0.2)', color: '#fde68a', border: '1px solid rgba(245,158,11,0.3)' }}>
                ⭐ {pg.rating} Rating
              </span>
              <span style={{ padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
                📍 {pg.distance} from metro
              </span>
            </div>
            <h1 className="details-name">{pg.name}</h1>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="details-body">
        <div className="container">
          <div className="details-layout">
            {/* Left Column */}
            <div>
                <h2 className="details-section-title">📋 About this PG</h2>
                <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                  {pg.name} is a premium {pg.gender.toLowerCase()} PG located in the heart of {pg.location}, Bangalore.
                  Situated just <strong style={{ color: 'var(--text-primary)' }}>{pg.distance}</strong> from the nearest metro station,
                  it offers excellent connectivity to major tech parks. The PG is known for its
                  top-class amenities, making it perfect for working professionals and students alike.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '24px' }}>
                  {[
                    { label: 'Location', value: pg.location, icon: '📍' },
                    { label: 'Total Floors', value: `${pg.totalFloors} Floors`, icon: '🏢' },
                    { label: 'Rooms Available', value: `${totalAvailable} Rooms`, icon: '🚪' },
                  ].map((item) => (
                    <div key={item.label} style={{
                      padding: '16px',
                      borderRadius: '12px',
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border)',
                      textAlign: 'center',
                    }}>
                      <div style={{ fontSize: '24px', marginBottom: '8px' }}>{item.icon}</div>
                      <div style={{ fontSize: '15px', fontWeight: 700 }}>{item.value}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div className="details-section">
                <h2 className="details-section-title">✨ Amenities</h2>
                <Amenities amenities={pg.amenities} />
              </div>

              {/* Room availability removed as requested */}

              {/* Sharing & Pricing removed as requested */}

              {/* Reviews */}
              <div className="details-section">
                <h2 className="details-section-title">💬 Tenant Reviews</h2>
                {pg.reviews && pg.reviews.length > 0 ? (
                  <div className="reviews-list">
                    {pg.reviews.map(review => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state" style={{ padding: '40px' }}>
                    <div className="empty-state-icon">💬</div>
                    <p style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to review!</p>
                  </div>
                )}
              </div>

              {/* Weekly Food Menu moved under reviews to use available space */}
              <div className="details-section">
                <h2 className="details-section-title">🍽️ Weekly Food Menu</h2>
                <WeeklyMenu />
              </div>
            </div>

            {/* Sidebar */}
            <div className="details-sidebar">
              <div className="booking-card">
                <div className="booking-price">
                  ₹{pg.rent.toLocaleString()}
                  <span> /month</span>
                </div>
                <div style={{ fontSize: '13px', color: totalAvailable > 0 ? 'var(--green)' : 'var(--red)', marginBottom: '4px' }}>
                  {totalAvailable > 0 ? `✅ ${totalAvailable} rooms available` : '❌ Fully occupied'}
                </div>

                <div className="booking-divider" />

                <table className="booking-info-table compact">
                  <tbody>
                    <tr>
                      <th>Location</th>
                      <td>{pg.location}</td>
                    </tr>
                    <tr>
                      <th>Rooms</th>
                      <td>{totalAvailable} available</td>
                    </tr>
                    <tr>
                      <th>Rating</th>
                      <td>{`⭐ ${pg.rating}`}</td>
                    </tr>
                  </tbody>
                </table>

                <div className="booking-divider" />

                <button
                  className="booking-btn"
                  id="book-now-detail-btn"
                  onClick={() => openBookingForm(pg, selectedRoom)}
                >
                  📋 Book Now
                </button>
              </div>

              {/* Sidebar: show a couple of tenant reviews in the space to the right */}
              <div className="sidebar-reviews">
                <h3 className="sidebar-section-title">💬 Tenant Reviews</h3>
                {pg.reviews && pg.reviews.length > 0 ? (
                  <div className="sidebar-reviews-list">
                    {pg.reviews.slice(0, 2).map(review => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state-small">No reviews yet.</div>
                )}
                {pg.reviews && pg.reviews.length > 2 && (
                  <button className="btn btn-ghost" onClick={() => {
                    const el = document.querySelector('.details-section-title');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }} style={{ marginTop: 10 }}>
                    See all reviews
                  </button>
                )}
              </div>

              {/* Weekly Food Menu (moved to sidebar) */}
              {/* Quick info card removed to declutter sidebar (was PGFinder Guarantee) */}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Form Modal */}
      {showBookingForm && bookingPG && (
        <BookingForm pg={bookingPG} />
      )}

      {showToast && (
        <div className="toast">
          {toastMsg}
        </div>
      )}
    </div>
    </>
  );
}
