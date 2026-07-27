import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
import { useEffect, useState } from "react";
//fetch data by product
export function useProducts() {
    const [Product, setProduct] = useState([]);
    const [Loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchProducts = async () => {
            const snapshot = await getDocs(collection(db, "Product"));
            setProduct(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
            setLoading(false);
        };
        fetchProducts();
    }, []);
    return { Product, Loading };
}
//fetch data by id for productdetail
export function useProduct(id) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("useProduct effect running, id =", id);
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const snap = await getDoc(doc(db, "Product", id));
                setProduct(snap.exists() ? { id: snap.id, ...snap.data() } : null);
            } catch (err) {
                setProduct(null);
            } finally {

                setLoading(false);
            }
        };
        if (id) {
            fetchProduct();
        } else {
            console.log("no id, skipping fetch");
        }
    }, [id]);

    return [product, loading];
}