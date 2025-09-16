import Skeleton from './Skeleton.jsx'
import Button from './Button.jsx'
import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid #444;
  padding: 1rem;
  border-radius: 8px;
  transition: box-shadow 0.2s, transform 0.2s;
  box-shadow: ${({ theme }) => theme.shadow};
  background-color: ${({ theme }) => theme.background};

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  }
`;

const Image = styled.img`
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  border-radius: 4px;
`;

const Title = styled.h2`
  font-size: 1.2rem;
  height: 3.6rem;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const Price = styled.p`
  font-weight: bold;
  color: ${({ theme }) => theme.primary};
`;

const Rating = styled.p`
  color: #f59e0b;
`;

const Tag = styled.span`
  background-color: ${({ theme }) => theme.primary};
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
`;

const Actions = styled.div`
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
`;


function ProductCard({ product, loading }) {
    if (loading) {
        return (
            <Card>
                <Skeleton height="190px" />
                <Skeleton height="20px" />
                <Skeleton height="20px" />
            </Card>
        )
    }

    return (
        <Card>
            <Image src={product.image} alt={product.title} loading="lazy" />
            <Title>{product.title}</Title>
            <Price>R$ {product.price}</Price>
            <Rating>{'★'.repeat(product.rating)}</Rating>
            {product.tag && <Tag>{product.tag}</Tag>}
            <Actions>
                <Button>Adicionar</Button>
                <Button variant="outline">Ver</Button>
            </Actions>
        </Card>
    )
}

export default ProductCard