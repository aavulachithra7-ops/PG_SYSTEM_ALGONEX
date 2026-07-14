import { useState, useEffect } from 'react';

export default function Navbar({ currentPage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <div className="navbar-logo" onClick={() => onNavigate('home')}>
          <div className="logo-icon">🏠</div>
          <span className="logo-text">PG<span>Finder</span></span>
        </div>

        <div className="navbar-nav">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'login', label: 'Login' },
          ].map(link => (
            <button
              key={link.id}
              className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
              onClick={() => onNavigate(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button className="nav-cta" onClick={() => onNavigate('login')}>
            🚀 List Your PG
          </button>
        </div>

        <button className="mobile-menu-btn" onClick={() => onNavigate('home')}>☰</button>
      </div>
    </nav>
  );
}
