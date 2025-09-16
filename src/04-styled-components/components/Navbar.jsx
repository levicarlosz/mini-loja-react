import styled from 'styled-components';

const Nav = styled.nav`
    position: fixed;
    top: 0;
    width: 100%;
    background-color: ${({ theme }) => theme.background};
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 10;
    box-shadow: ${({ theme }) => theme.shadow};
`;

const Logo = styled.div`
    font-weight: bold;
`;

const Controls = styled.div`
    display: flex;
    align-items: center;
`;

const ThemeToggle = styled.button`
    margin-right: 1rem;
    padding: 0.6em 1.2em;
    border-radius: 8px;
    border: 1px solid transparent;
    cursor: pointer;
    background-color: ${({ theme }) => theme.primary};
    color: white;
`;

const CartBadge = styled.span`
    background-color: ${({ theme }) => theme.primary};
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 9999px;
`;

function Navbar({ toggleTheme, currentTheme }) {
    return (
        <Nav>
            <Logo>Logo</Logo>
            <Controls>
                <ThemeToggle onClick={toggleTheme}>
                    Toggle {currentTheme === 'dark' ? 'Light' : 'Dark'}
                </ThemeToggle>
                <CartBadge>Cart (0)</CartBadge>
            </Controls>
        </Nav>
    )
}

export default Navbar