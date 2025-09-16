import { useProducts } from '../hooks/useProducts.js';
import ProductCard from './components/ProductCard';
import './styles/global.css';

function CssGlobalPage() {
    const { products, loading } = useProducts();

    return (
        <div className="product-grid">
            {loading
                ? Array.from({ length: 6 }).map((_, index) => <ProductCard key={index} loading />)
                : products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
    );
}

export default CssGlobalPage;