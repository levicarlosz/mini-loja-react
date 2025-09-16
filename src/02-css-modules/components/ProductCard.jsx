import Skeleton from './Skeleton'
import Button from './Button'
import styles from './ProductCard.module.css'

function ProductCard({ product, loading }) {
    if (loading) {
        return (
            <div className={styles.card}>
                <Skeleton />
                <Skeleton />
                <Skeleton />
            </div>
        )
    }

    return (
        <div className={styles.card}>
            <img src={product.image} alt={product.title} loading="lazy" className={styles.image} />
            <h2 className={styles.title}>{product.title}</h2>
            <p className={styles.price}>R$ {product.price}</p>
            <p className={styles.rating}>{'★'.repeat(product.rating)}</p>
            {product.tag && <span className={styles.tag}>{product.tag}</span>}
            <div className={styles.actions}>
                <Button>Adicionar</Button>
                <Button variant="outline">Ver</Button>
            </div>
        </div>
    )
}

export default ProductCard