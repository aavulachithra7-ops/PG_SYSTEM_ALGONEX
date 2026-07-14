import { useState } from 'react';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import PGCard from '../components/PGCard';
import { pgData } from '../data/pgData';

export default function Home({ onViewDetails }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [filters, setFilters] = useState({
    gender: 'All',
    sort: 'rent-asc',
    maxRent: 'all',
  });

  const handleSearch = () => setActiveSearch(searchQuery);

  const filtered = pgData
    .filter(pg => {
      const q = activeSearch.toLowerCase();
      const matchesSearch = !q || pg.name.toLowerCase().includes(q) || pg.location.toLowerCase().includes(q);
      const matchesGender = filters.gender === 'All' || pg.gender === filters.gender;
      const matchesRent = filters.maxRent === 'all' || pg.rent <= Number(filters.maxRent);
      return matchesSearch && matchesGender && matchesRent;
    })
    .sort((a, b) => {
      if (filters.sort === 'rent-asc') return a.rent - b.rent;
      if (filters.sort === 'rent-desc') return b.rent - a.rent;
      if (filters.sort === 'rating') return b.rating - a.rating;
      if (filters.sort === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
      return 0;
    });

  return (
    <>
      <Hero
        searchComponent={
          <SearchBar
            searchQuery={searchQuery}
            onSearch={setSearchQuery}
            onSubmit={handleSearch}
          />
        }
      />

      <section className="main-section">
        <div className="container">
          <Filters filters={filters} onFilterChange={setFilters} />

          <div style={{ marginTop: '40px' }}>
            <div className="section-header">
              <h2 className="section-title">
                🏠 PGs in <span className="gradient-text">Marathahalli</span>
              </h2>
              <span className="section-count">{filtered.length} listings found</span>
            </div>

            {filtered.length === 0 ? (
              <div className="no-results">
                <div style={{ fontSize: '60px', marginBottom: '16px' }}>🔍</div>
                <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', fontWeight: 700, marginBottom: '10px' }}>
                  No PGs found
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
                  Try adjusting your filters or search query.
                </p>
              </div>
            ) : (
              <div className="pg-grid">
                {filtered.map(pg => (
                  <PGCard key={pg.id} pg={pg} onViewDetails={onViewDetails} />
                ))}
              </div>
            )}
          </div>

          {/* Features Banner */}
          <div style={{
            marginTop: '80px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
          }}>
            {[
              { icon: '✅', title: 'Verified Listings', desc: 'All PGs are personally verified by our team' },
              { icon: '⚡', title: 'Real-time Availability', desc: 'Instant floor-wise room availability updates' },
              { icon: '🍽️', title: 'Weekly Food Menu', desc: 'View daily meal plans before you move in' },
              { icon: '₹', title: 'Zero Brokerage', desc: 'Find your PG without paying any hidden fees' },
            ].map((f, i) => (
              <div key={i} style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border)',
                textAlign: 'center',
                transition: 'all 0.3s',
              }}>
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>{f.icon}</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>
                  {f.title}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
