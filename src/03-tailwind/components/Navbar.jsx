import { useState, useEffect } from 'react'

function Navbar() {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark')
    }

    return (
        <nav className="fixed top-0 w-full bg-white dark:bg-gray-800 p-4 flex justify-between items-center z-10 shadow-md">
            <div className="font-bold text-lg text-primary">Logo</div>
            <div className="flex items-center">
                <button onClick={toggleTheme} className="mr-4 px-4 py-2 rounded-md bg-primary text-white hover:bg-primary-hover">
                    Toggle {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
                <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full">Cart (0)</span>
            </div>
        </nav>
    )
}

export default Navbar