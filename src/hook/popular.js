import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

export const usePopular = () => {
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "Popular"));
        const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPopular(items);
      } catch (error) {
        console.error("Error fetching popular jerseys:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { popular, loading };
};