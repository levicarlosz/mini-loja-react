import styles from './Button.module.css'

function Button({ children, variant = 'solid', ...props }) {
    return (
        <button className={`${styles.button} ${styles[variant]}`} {...props}>
            {children}
        </button>
    )
}

export default Button