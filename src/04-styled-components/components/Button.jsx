import styled, { css } from 'styled-components';

const variants = {
    solid: css`
    background-color: ${({ theme }) => theme.primary};
    color: white;

    &:hover {
        background-color: ${({ theme }) => theme.primaryHover};
    }
  `,
    outline: css`
    background-color: transparent;
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};

    &:hover {
        background-color: ${({ theme }) => theme.primary};
        color: white;
    }
  `,
    ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.primary};

    &:hover {
        background-color: #2a2a2a;
    }
  `,
};

const StyledButton = styled.button`
  padding: 0.6em 1.2em;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.25s;

  &:focus {
    outline: 4px auto -webkit-focus-ring-color;
  }
  
  ${({ variant }) => variants[variant]}
`;

function Button({ children, variant = 'solid', ...props }) {
    return (
        <StyledButton variant={variant} {...props}>
            {children}
        </StyledButton>
    )
}

export default Button