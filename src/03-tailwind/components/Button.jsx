function Button({ children, variant = 'solid', ...props }) {
    const baseClasses = "px-4 py-2 rounded-md font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"

    const variants = {
        solid: "bg-primary text-white hover:bg-primary-hover",
        outline: "bg-transparent text-primary border border-primary hover:bg-primary hover:text-white",
        ghost: "bg-transparent text-primary hover:bg-gray-200 dark:hover:bg-gray-700",
    }

    return (
        <button className={`${baseClasses} ${variants[variant]}`} {...props}>
            {children}
        </button>
    )
}

export default Button