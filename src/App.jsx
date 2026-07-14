import { useState } from 'react';
import { BookingProvider } from './context/BookingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PGDetails from './pages/PGDetails';
import Login from './pages/Login';
import About from './pages/About';
import './index.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPG, setSelectedPG] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedPG(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (pg) => {
    setSelectedPG(pg);
    setCurrentPage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setCurrentPage('home');
    setSelectedPG(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showFooter = currentPage !== 'login';

  return (
    <BookingProvider>
      <div>
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main>
          {currentPage === 'home' && <Home onViewDetails={handleViewDetails} />}
          {currentPage === 'details' && selectedPG && <PGDetails pg={selectedPG} onBack={handleBack} />}
          {currentPage === 'login' && <Login onNavigate={handleNavigate} />}
          {currentPage === 'about' && <About onNavigate={handleNavigate} />}
        </main>

        {showFooter && <Footer onNavigate={handleNavigate} />}
      </div>
    </BookingProvider>
  );
}
