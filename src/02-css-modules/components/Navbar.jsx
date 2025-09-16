import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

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
        <nav className={styles.navbar}>
            <div className={styles.logo}>Logo</div>
            <div className={styles.controls}>
                <button onClick={toggleTheme} className={styles.themeToggle}>
                    Toggle {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
                <span className={styles.cartBadge}>Cart (0)</span>
            </div>
        </nav>
    )
}

export default Navbar