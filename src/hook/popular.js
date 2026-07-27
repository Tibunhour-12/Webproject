import { useEffect, useState } from "react";
import { collection,doc,getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
export function usePopular(){
    const [popular,setPopular]=useState([]);
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        const fetchPopular= async()=>{
            const snapshot=await getDocs(collection(db,"Popular"));
            const data=snapshot.docs.map((doc)=>({
                id:doc.id,
                ...doc.data(),
            }));
            setPopular(data);
            setLoading(false);
        };
        fetchPopular();
    },[]);
    return{popular,loading}
}