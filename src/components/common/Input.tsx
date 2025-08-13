import React, { forwardRef } from 'react';
import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';

type InputSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  inputSize?: InputSize;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  label?: string;
  helperText?: string;
  fullWidth?: boolean;
  multiline?: boolean;
  rows?: number;
}

type InputProps =
  & BaseProps
  & React.InputHTMLAttributes<HTMLInputElement>
  & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const getInputSize = (size: InputSize) => {
  switch (size) {
    case 'sm':
      return css`
        font-size: ${theme.fontSizes.sm};
        padding: 0 ${theme.space[3]};
        height: 32px;
      `;
    case 'md':
      return css`
        font-size: ${theme.fontSizes.md};
        padding: 0 ${theme.space[4]};
        height: 40px;
      `;
    case 'lg':
      return css`
        font-size: ${theme.fontSizes.lg};
        padding: 0 ${theme.space[5]};
        height: 48px;
      `;
    default:
      return '';
  }
};

const getTextareaSize = (size: InputSize) => {
  switch (size) {
    case 'sm':
      return css`
        font-size: ${theme.fontSizes.sm};
        padding: ${theme.space[2]} ${theme.space[3]};
      `;
    case 'md':
      return css`
        font-size: ${theme.fontSizes.md};
        padding: ${theme.space[3]} ${theme.space[4]};
      `;
    case 'lg':
      return css`
        font-size: ${theme.fontSizes.lg};
        padding: ${theme.space[4]} ${theme.space[5]};
      `;
    default:
      return '';
  }
};

const InputContainer = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  margin-bottom: ${theme.space[4]};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
`;

const InputLabel = styled.label`
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.gray[700]};
  margin-bottom: ${theme.space[2]};
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const commonInputStyle = css<{
  $size?: InputSize;
  $hasError?: boolean;
  $hasLeftIcon?: boolean;
  $hasRightIcon?: boolean;
}>`
  width: 100%;
  border: 1px solid ${({ $hasError }) => ($hasError ? theme.colors.error : theme.colors.gray[300])};
  border-radius: ${theme.radii.md};
  background-color: ${theme.colors.white};
  color: ${theme.colors.gray[900]};
  transition: all 0.2s ease-in-out;

  padding-left: ${({ $hasLeftIcon }) => ($hasLeftIcon ? '2.5rem' : undefined)};
  padding-right: ${({ $hasRightIcon }) => ($hasRightIcon ? '2.5rem' : undefined)};
  
  &:focus {
    outline: none;
    border-color: ${({ $hasError }) => ($hasError ? theme.colors.error : theme.colors.primary)};
    box-shadow: 0 0 0 3px ${({ $hasError }) =>
      $hasError ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.2)'};
  }

  &::placeholder {
    color: ${theme.colors.gray[400]};
  }

  &:disabled {
    background-color: ${theme.colors.gray[100]};
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

const StyledInput = styled.input<{ $size?: InputSize; $hasError?: boolean; $hasLeftIcon?: boolean; $hasRightIcon?: boolean; }>`
  ${commonInputStyle}
  ${({ $size = 'md' }) => getInputSize($size)}
`;

const StyledTextarea = styled.textarea<{ $size?: InputSize; $hasError?: boolean; $hasLeftIcon?: boolean; $hasRightIcon?: boolean; }>`
  ${commonInputStyle}
  resize: vertical;
  ${({ $size = 'md' }) => getTextareaSize($size)}
`;

const IconWrapper = styled.div<{ $position: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $position }) => ($position === 'left' ? 'left: 0.75rem;' : 'right: 0.75rem;')}
  color: ${theme.colors.gray[500]};
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`;

const ErrorText = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.error};
  margin-top: ${theme.space[1]};
  margin-bottom: 0;
`;

const HelperText = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[500]};
  margin-top: ${theme.space[1]};
  margin-bottom: 0;
`;

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(({
  inputSize = 'md',
  error,
  leftIcon,
  rightIcon,
  label,
  helperText,
  fullWidth = false,
  multiline = false,
  rows = 3,
  ...props
}, ref) => {
  return (
    <InputContainer $fullWidth={fullWidth}>
      {label && <InputLabel>{label}</InputLabel>}
      <InputWrapper>
        {leftIcon && <IconWrapper $position="left">{leftIcon}</IconWrapper>}
        {multiline ? (
          <StyledTextarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            rows={rows}
            $size={inputSize}
            $hasError={!!error}
            $hasLeftIcon={!!leftIcon}
            $hasRightIcon={!!rightIcon}
            {...props}
          />
        ) : (
          <StyledInput
            ref={ref as React.Ref<HTMLInputElement>}
            $size={inputSize}
            $hasError={!!error}
            $hasLeftIcon={!!leftIcon}
            $hasRightIcon={!!rightIcon}
            {...props}
          />
        )}
        {rightIcon && <IconWrapper $position="right">{rightIcon}</IconWrapper>}
      </InputWrapper>
      {error && <ErrorText>{error}</ErrorText>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </InputContainer>
  );
});

Input.displayName = 'Input';

export default Input;
