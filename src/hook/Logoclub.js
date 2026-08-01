import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

export function useclub() {
    const [Logoclub, setLogoclub] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchclub = async () => {
            const snapshot = await getDocs(collection(db, "clubs"));
            const data = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            console.log(data)
            setLogoclub(data);
            setLoading(false);
        };
        fetchclub();
    }, []);

    return { Logoclub, loading }; 

}