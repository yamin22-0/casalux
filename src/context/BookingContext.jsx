import { createContext, useContext, useState } from 'react';
import { getBookings, getBookingsByUser } from '../services/api';

const BookingContext = createContext();

export const useBookings = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllBookings = async () => {
    try {
      setLoading(true);
      const res = await getBookings();
      setBookings(res.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserBookings = async (userId) => {
    try {
      setLoading(true);
      const res = await getBookingsByUser(userId);
      setBookings(res.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BookingContext.Provider value={{ bookings, loading, fetchAllBookings, fetchUserBookings, setBookings }}>
      {children}
    </BookingContext.Provider>
  );
};
