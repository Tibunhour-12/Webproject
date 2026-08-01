// useFavorites.js
import { useState, useEffect } from "react";
import { auth, db } from "../config/firebase";
import {
  collection, doc, setDoc, deleteDoc, onSnapshot
} from "firebase/firestore";
import { useAuth } from "./Auth"; 
export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const { user } = useAuth(); 

  useEffect(() => {
    if (!user) {
      setFavorites([]); // clear favorites when logged out
      return;
    }
    const ref = collection(db, "users", user.uid, "favorites");
    const unsub = onSnapshot(ref, (snap) => {
      setFavorites(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, [user]);

  const toggleFavorite = async (product) => {
    if (!user) return; // TODO: redirect to login
    const ref = doc(db, "users", user.uid, "favorites", product.id);
    const isFav = favorites.some((f) => f.id === product.id);
    if (isFav) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, {
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        addedAt: new Date(),
      });
    }
  };

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  return { favorites, toggleFavorite, isFavorite };
}