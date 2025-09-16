function Button({ children, variant = 'solid', ...props }) {
    const baseStyles = {
        padding: '0.6em 1.2em',
        borderRadius: '8px',
        border: '1px solid transparent',
        cursor: 'pointer',
        transition: 'border-color 0.25s',
    }

    const variantStyles = {
        solid: {
            backgroundColor: 'var(--color-primary)',
            color: 'white',
        },
        outline: {
            backgroundColor: 'transparent',
            color: 'var(--color-primary)',
            borderColor: 'var(--color-primary)',
        },
        ghost: {
            backgroundColor: 'transparent',
            color: 'var(--color-primary)',
        },
    }

    return (
        <button style={{ ...baseStyles, ...variantStyles[variant] }} {...props}>
            {children}
        </button>
    )
}

export default Button