import { useProducts } from '../hooks/useProducts.js';
import ProductCard from './components/ProductCard';

function TailwindPage() {
    const { products, loading } = useProducts();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
            {loading
                ? Array.from({ length: 6 }).map((_, index) => <ProductCard key={index} loading />)
                : products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
    );
}

export default TailwindPage;