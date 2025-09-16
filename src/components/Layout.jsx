import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { SunIcon } from './Icons/SunIcon';
import { MoonIcon } from './Icons/MoonIcon';

export default function Layout() {
    const { theme, toggleTheme } = useTheme();

    return (
        <>
            <header className="main-header">
                <nav className="main-nav">
                    <NavLink to="/css-global">CSS Global</NavLink>
                    <NavLink to="/css-modules">CSS Modules</NavLink>
                    <NavLink to="/tailwind">Tailwind CSS</NavLink>
                    <NavLink to="/styled-components">Styled-Components</NavLink>
                </nav>
                <div className="controls">
                    <button onClick={toggleTheme} className="theme-toggle" aria-label={`Ativar modo ${theme === 'dark' ? 'claro' : 'escuro'}`}>
                        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                    </button>
                    <div className="cart-badge">Cart (0)</div>
                </div>
            </header>
            <main className="content-area">
                <Outlet />
            </main>
        </>
    );
}