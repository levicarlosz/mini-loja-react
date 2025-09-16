import Skeleton from './Skeleton'
import Button from './Button'

function ProductCard({ product, loading }) {
    if (loading) {
        return (
            <div>
                <Skeleton height="300px" />
                <Skeleton height="20px" width="80%" />
                <Skeleton height="20px" width="30%" />
            </div>
        )
    }

    return (
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', transition: 'box-shadow 0.2s', boxShadow: 'var(--shadow)' }}>
            <img src={product.image} alt={product.title} loading="lazy" style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }} />
            <h2 style={{ fontSize: '1.2rem', height: '3.6rem', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {product.title}
            </h2>
            <p>R$ {product.price}</p>
            <p>{'★'.repeat(product.rating)}</p>
            {product.tag && <span style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{product.tag}</span>}
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <Button>Adicionar</Button>
                <Button variant="outline">Ver</Button>
            </div>
        </div>
    )
}

export default ProductCard