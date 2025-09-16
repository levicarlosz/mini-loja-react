import { ThemeProvider } from 'styled-components';
import { useTheme } from '../hooks/useTheme.js';
import { useProducts } from '../hooks/useProducts';
import { lightTheme, darkTheme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';
import ProductCard from './components/ProductCard';
import styled from 'styled-components';

const ProductGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
  grid-template-columns: repeat(1, 1fr);

  @media (min-width: 481px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 769px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1025px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

function StyledComponentsPage() {
    const { theme } = useTheme();
    const { products, loading } = useProducts();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <ThemeProvider theme={currentTheme}>
            <GlobalStyle />
            <ProductGrid>
                {loading
                    ? Array.from({ length: 6 }).map((_, index) => <ProductCard key={index} loading />)
                    : products.map(product => <ProductCard key={product.id} product={product} />)}
            </ProductGrid>
        </ThemeProvider>
    );
}

export default StyledComponentsPage;