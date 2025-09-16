import { useState, useEffect } from 'react'

function Navbar() {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark')
    }

    return (
        <nav style={{ position: 'fixed', top: 0, width: '100%', backgroundColor: 'var(--color-surface)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
            <div>Logo</div>
            <div>
                <button onClick={toggleTheme}>
                    Toggle {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
                <span style={{ marginLeft: '1rem' }}>Cart (0)</span>
            </div>
        </nav>
    )
}

export default Navbar