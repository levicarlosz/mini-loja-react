import Skeleton from './Skeleton'
import Button from './Button'

function ProductCard({ product, loading }) {
    if (loading) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
                <Skeleton className="h-48" />
                <Skeleton className="h-6 w-3/4 mt-4" />
                <Skeleton className="h-6 w-1/4 mt-2" />
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-xl">
            <img src={product.image} alt={product.title} loading="lazy" className="w-full h-48 object-cover rounded-md" />
            <h2 className="text-lg font-semibold mt-4 h-14 overflow-hidden text-ellipsis">{product.title}</h2>
            <p className="font-bold text-primary mt-2">R$ {product.price}</p>
            <p className="text-yellow-500">{'★'.repeat(product.rating)}</p>
            {product.tag && <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full mt-2 inline-block">{product.tag}</span>}
            <div className="mt-4 flex gap-2">
                <Button>Adicionar</Button>
                <Button variant="outline">Ver</Button>
            </div>
        </div>
    )
}

export default ProductCard