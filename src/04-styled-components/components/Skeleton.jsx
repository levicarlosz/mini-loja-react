import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
    50% {
        opacity: .5;
    }
`;

const StyledSkeleton = styled.div`
    background-color: #333;
    border-radius: 4px;
    margin-bottom: 0.5rem;
    animation: ${pulse} 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    height: ${({ height }) => height || '20px'};
    width: ${({ width }) => width || '100%'};
`;

function Skeleton({ height, width }) {
    return <StyledSkeleton height={height} width={width} />
}

export default Skeleton