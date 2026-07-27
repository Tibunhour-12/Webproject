import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

export function useTrending() {
    const [trending, setTrending] = useState([]); 
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrending = async () => {
            const snapshot = await getDocs(collection(db, "trending"));
            const data = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setTrending(data);
            setLoading(false);
        };
        fetchTrending();
    }, []); 

    return { trending, loading };
}