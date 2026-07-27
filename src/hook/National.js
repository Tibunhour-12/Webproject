import { useEffect,useState } from "react";
import { collection,getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

export function usenational() {
    const [National, setNational] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNatioanl = async () => {
            const snapshot = await getDocs(collection(db, "National"));
            const data = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setNational(data);
            setLoading(false);
        };
        fetchNatioanl();
    }, []);

    return { National, loading }; 

}