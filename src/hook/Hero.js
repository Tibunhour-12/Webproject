import { useEffect, useState } from "react";
import { collection,doc,getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
export function useHero(){
    const [Hero,setHero]=useState([]);
    const [loading,setLoading]=useState(false);

    // useEffect(()=>{
    //     const fetchHero= async()=>{
    //         const snapshot=await getDocs(collection(db,"hero"));
    //         const data=snapshot.docs.map((doc)=>({
    //             id:doc.id,
    //             ...doc.data(),
    //         }));
    //         setHero(data);
    //         setLoading(false);
    //     };
    //     fetchHero();
    // },[]);
    useEffect(()=>{
        const fetchHero= async()=>{
            try{
                setLoading(true);
                const snapshot=await getDocs(collection(db,"Hero"));
            const data=snapshot.docs.map((doc)=>({
                id:doc.id,
                ...doc.data(),
            }));
            setHero(data);            
            }catch(err){
                console.log(err);
            }
            finally{
                setLoading(false);
            }
            
            
        };
        fetchHero();
    },[]);

    
    return{Hero,loading}
}