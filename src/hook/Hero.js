import { useEffect, useState } from "react";
import { collection,doc,getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
export function useHero(){
    const [Hero,setHero]=useState([]);
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        const fetchHero= async()=>{
            const snapshot=await getDocs(collection(db,"Hero"));
            const data=snapshot.docs.map((doc)=>({
                id:doc.id,
                ...doc.data(),
            }));
            setHero(data);
            setLoading(false);
        };
        fetchHero();
    },[]);
    return{Hero,loading}
}