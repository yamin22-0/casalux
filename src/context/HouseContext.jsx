import { createContext, useContext, useState, useEffect } from 'react';
import { getHouses } from '../services/api';

const HouseContext = createContext();

export const useHouses = () => useContext(HouseContext);

export const HouseProvider = ({ children }) => {
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHouses = async () => {
    try {
      setLoading(true);
      const res = await getHouses();
      setHouses(res.data);
    } catch (err) {
      setError('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHouses(); }, []);

  const refreshHouses = () => fetchHouses();

  return (
    <HouseContext.Provider value={{ houses, loading, error, refreshHouses, setHouses }}>
      {children}
    </HouseContext.Provider>
  );
};
