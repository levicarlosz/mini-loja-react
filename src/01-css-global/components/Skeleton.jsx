function Skeleton({ width, height }) {
    return (
        <div style={{
            width,
            height,
            backgroundColor: '#333',
            borderRadius: '4px',
            marginBottom: '0.5rem',
            animation: 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }} />
    )
}

export default Skeleton