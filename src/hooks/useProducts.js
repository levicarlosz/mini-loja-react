import { useState, useEffect } from 'react';
import { productsData } from '../data/products';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setProducts(productsData);
            setLoading(false);
        }, 1500); // Simula atraso da rede
        return () => clearTimeout(timer);
    }, []);

    return { products, loading };
};