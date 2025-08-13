import React from 'react';
import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  as?: React.ElementType;
  to?: string; // For Link component
}

const getButtonStyles = (variant: ButtonVariant) => {
  switch (variant) {
    case 'primary':
      return css`
        background-color: ${theme.colors.primary};
        color: ${theme.colors.white};
        border: 1px solid ${theme.colors.primary};
        
        &:hover:not(:disabled) {
          background-color: #2563EB; /* Darker blue */
        }
        
        &:active:not(:disabled) {
          background-color: #1D4ED8; /* Even darker blue */
        }
      `;
    case 'secondary':
      return css`
        background-color: ${theme.colors.secondary};
        color: ${theme.colors.white};
        border: 1px solid ${theme.colors.secondary};
        
        &:hover:not(:disabled) {
          background-color: #059669; /* Darker green */
        }
        
        &:active:not(:disabled) {
          background-color: #047857; /* Even darker green */
        }
      `;
    case 'outline':
      return css`
        background-color: transparent;
        color: ${theme.colors.primary};
        border: 1px solid ${theme.colors.primary};
        
        &:hover:not(:disabled) {
          background-color: rgba(59, 130, 246, 0.05);
        }
        
        &:active:not(:disabled) {
          background-color: rgba(59, 130, 246, 0.1);
        }
      `;
    case 'ghost':
      return css`
        background-color: transparent;
        color: ${theme.colors.primary};
        border: 1px solid transparent;
        
        &:hover:not(:disabled) {
          background-color: rgba(59, 130, 246, 0.05);
        }
        
        &:active:not(:disabled) {
          background-color: rgba(59, 130, 246, 0.1);
        }
      `;
    default:
      return '';
  }
};

const getButtonSize = (size: ButtonSize) => {
  switch (size) {
    case 'sm':
      return css`
        height: 32px;
        padding: 0 ${theme.space[3]};
        font-size: ${theme.fontSizes.sm};
      `;
    case 'md':
      return css`
        height: 40px;
        padding: 0 ${theme.space[4]};
        font-size: ${theme.fontSizes.md};
      `;
    case 'lg':
      return css`
        height: 48px;
        padding: 0 ${theme.space[5]};
        font-size: ${theme.fontSizes.lg};
      `;
    default:
      return '';
  }
};

// Create a type for the styled component props to avoid DOM attribute warnings
type StyledButtonProps = {
  $variant?: ButtonVariant;
  $size?: ButtonSize;
  $fullWidth?: boolean;
  $isLoading?: boolean;
};

const StyledButton = styled.button.attrs<StyledButtonProps & { as?: React.ElementType }>((props) => props)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${theme.radii.md};
  font-weight: ${theme.fontWeights.medium};
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  outline: none;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  gap: ${theme.space[2]};
  
  ${({ $variant = 'primary' }) => getButtonStyles($variant)};
  ${({ $size = 'md' }) => getButtonSize($size)};
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  /* Loading state */
  ${({ $isLoading }) =>
    $isLoading &&
    css`
      position: relative;
      color: transparent;
      pointer-events: none;
      
      &::after {
        content: '';
        position: absolute;
        width: 16px;
        height: 16px;
        top: 50%;
        left: 50%;
        margin: -8px 0 0 -8px;
        border-radius: 50%;
        border: 2px solid currentColor;
        border-color: currentColor transparent currentColor transparent;
        animation: button-loading-spinner 1.2s linear infinite;
      }
      
      @keyframes button-loading-spinner {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `}
`;

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  ...props
}) => {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      $isLoading={isLoading}
      {...props}
    >
      {leftIcon && !isLoading && leftIcon}
      {children}
      {rightIcon && !isLoading && rightIcon}
    </StyledButton>
  );
};

export default Button;