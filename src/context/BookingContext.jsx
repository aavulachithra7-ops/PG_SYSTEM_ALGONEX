import { createContext, useContext, useState, useCallback } from 'react';
import { generateRooms } from '../data/rooms';

const BookingContext = createContext(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}

// Generate a unique booking ID like PG-2026-001245
let bookingCounter = parseInt(localStorage.getItem('pgBookingCounter') || '0', 10);

function generateBookingId() {
  bookingCounter += 1;
  localStorage.setItem('pgBookingCounter', String(bookingCounter));
  const year = new Date().getFullYear();
  return `PG-${year}-${String(bookingCounter).padStart(6, '0')}`;
}

export function BookingProvider({ children }) {
  // Room states keyed by PG id
  const [roomsByPG, setRoomsByPG] = useState({});
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pgBookings') || '[]');
    } catch { return []; }
  });
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingPG, setBookingPG] = useState(null);

  // Initialize rooms for a PG if not already done
  const getRooms = useCallback((pgId, totalFloors) => {
    if (roomsByPG[pgId]) return roomsByPG[pgId];
    const rooms = generateRooms(totalFloors);
    setRoomsByPG(prev => ({ ...prev, [pgId]: rooms }));
    return rooms;
  }, [roomsByPG]);

  const selectRoom = useCallback((room) => {
    if (room.status !== 'available') return;
    setSelectedRoom(room);
  }, []);

  const clearSelectedRoom = useCallback(() => {
    setSelectedRoom(null);
  }, []);

  const openBookingForm = useCallback((pg, room = null) => {
    setBookingPG(pg);
    if (room) setSelectedRoom(room);
    setShowBookingForm(true);
  }, []);

  const closeBookingForm = useCallback(() => {
    setShowBookingForm(false);
    setSelectedRoom(null);
    setBookingPG(null);
  }, []);

  const addBooking = useCallback((bookingData) => {
    const id = generateBookingId();
    const newBooking = {
      ...bookingData,
      bookingId: id,
      timestamp: new Date().toISOString(),
    };

    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('pgBookings', JSON.stringify(updatedBookings));

    // Mark the room as booked
    if (bookingData.roomNumber && bookingData.pgId) {
      setRoomsByPG(prev => {
        const pgRooms = prev[bookingData.pgId];
        if (!pgRooms) return prev;
        const updated = pgRooms.map(r =>
          r.roomNumber === bookingData.roomNumber
            ? { ...r, status: 'booked' }
            : r
        );
        return { ...prev, [bookingData.pgId]: updated };
      });
    }

    setSelectedRoom(null);
    return id;
  }, [bookings]);

  return (
    <BookingContext.Provider value={{
      roomsByPG,
      getRooms,
      bookings,
      selectedRoom,
      selectRoom,
      clearSelectedRoom,
      showBookingForm,
      bookingPG,
      openBookingForm,
      closeBookingForm,
      addBooking,
    }}>
      {children}
    </BookingContext.Provider>
  );
}
