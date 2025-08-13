import React from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  padding?: keyof typeof theme.space;
  elevation?: 'sm' | 'md' | 'lg';
  borderRadius?: keyof typeof theme.radii;
  className?: string;
}

const getShadow = (elevation: 'sm' | 'md' | 'lg') => {
  switch (elevation) {
    case 'sm':
      return theme.shadows.sm;
    case 'md':
      return theme.shadows.md;
    case 'lg':
      return theme.shadows.lg;
    default:
      return theme.shadows.default;
  }
};

const CardContainer = styled.div<{
  $padding: keyof typeof theme.space;
  $elevation: 'sm' | 'md' | 'lg';
  $borderRadius: keyof typeof theme.radii;
}>`
  background-color: ${theme.colors.white};
  border-radius: ${({ $borderRadius }) => theme.radii[$borderRadius]};
  box-shadow: ${({ $elevation }) => getShadow($elevation)};
  overflow: hidden;
  width: 100%;
`;

const CardHeader = styled.div<{ $padding: keyof typeof theme.space }>`
  padding: ${({ $padding }) => theme.space[$padding]};
  border-bottom: 1px solid ${theme.colors.gray[200]};
`;

const CardTitle = styled.h3`
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[900]};
  margin: 0;
`;

const CardSubtitle = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[500]};
  margin: ${theme.space[1]} 0 0 0;
`;

const CardBody = styled.div<{ $padding: keyof typeof theme.space }>`
  padding: ${({ $padding }) => theme.space[$padding]};
`;

const CardFooter = styled.div<{ $padding: keyof typeof theme.space }>`
  padding: ${({ $padding }) => theme.space[$padding]};
  border-top: 1px solid ${theme.colors.gray[200]};
`;

const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  footer,
  padding = 6,
  elevation = 'md',
  borderRadius = 'lg',
  className,
}) => {
  const hasHeader = title || subtitle;
  
  return (
    <CardContainer 
      $padding={padding} 
      $elevation={elevation} 
      $borderRadius={borderRadius}
      className={className}
    >
      {hasHeader && (
        <CardHeader $padding={padding}>
          {title && <CardTitle>{title}</CardTitle>}
          {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
        </CardHeader>
      )}
      <CardBody $padding={padding}>{children}</CardBody>
      {footer && <CardFooter $padding={padding}>{footer}</CardFooter>}
    </CardContainer>
  );
};

export default Card;