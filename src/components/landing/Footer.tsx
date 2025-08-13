// src/components/landing/Footer.tsx
import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

// --- Styled Components (Meticulously styled to match the design) ---

const FooterWrapper = styled.footer`
  // 1. Correct dark background color
  background-color: #ffffffff; 
  padding: 5rem 1.5rem;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const LinksGrid = styled.div`
  display: grid;
  // 2. Responsive grid: 2 columns on mobile, 4 on desktop
  grid-template-columns: repeat(2, 1fr); 
  gap: 3rem;
  padding-bottom: 4rem; // Space between links and copyright
    margin-left: 120px; /* 👈 shift right as desired */


  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const LinkGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem; // Space between the title and the first link
`;

const GroupTitle = styled.h4`
  // 3. Exact color and font style for titles
  font-size: 1rem; // 16px
  font-weight: 600;
  color: #050506ff; // Muted gray for non-interactive titles
`;

const LinksList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem; // Space between each link
`;

// 4. Interface to handle the optional arrow
interface LinkProps {
  hasarrow?: 'true';
}

const StyledLink = styled(Link)<LinkProps>`
  color: #5b5b5bff; // Bright off-white for links
  font-size: 0.95rem;
  text-decoration: none;
  transition: color 0.2s ease-in-out;
  width: fit-content; // Ensures hover effect only covers the text

  &:hover {
    color: #5b5b5bff; // Brighten on hover
  }

  // 5. Add the arrow using a pseudo-element if the 'hasarrow' prop is present
  &::after {
    content: ${props => (props.hasarrow ? "' >'" : "''")};
    margin-left: ${props => (props.hasarrow ? '0.25rem' : '0')};
    color: #9CA3AF; // Arrow has the muted color
  }
`;

const Copyright = styled.div`
  // 6. NO border-top, as per the design
  text-align: center;
  font-size: .890rem; // 14px
  font-weight: 600;
  color: #505257ff; // Muted color for copyright text
`;

// --- Main Footer Component ---

const Footer: React.FC = () => {
  return (
    <FooterWrapper>
      <Container>
        <LinksGrid>
          {/* Column 1: Navigation */}
          <LinkGroup>
            <GroupTitle>Navigation</GroupTitle>
            <LinksList>
              <StyledLink to="/">Home</StyledLink>
              <StyledLink to="/">Features</StyledLink>
              <StyledLink to="/">Pricing</StyledLink>
              <StyledLink to="/">Integration</StyledLink>
              <StyledLink to="/">Contact</StyledLink>
            </LinksList>
          </LinkGroup>

          {/* Column 2: Company */}
          <LinkGroup>
            <GroupTitle>Company</GroupTitle>
            <LinksList>
              <StyledLink to="/" hasarrow="true">About Us</StyledLink>
              <StyledLink to="/" hasarrow="true">Contact Us</StyledLink>
            </LinksList>
          </LinkGroup>

          {/* Column 3: Other Pages */}
          <LinkGroup>
            <GroupTitle>Other Pages</GroupTitle>
            <LinksList>
              <StyledLink to="/" hasarrow="true">404</StyledLink>
              <StyledLink to="/" hasarrow="true">Privacy Policy</StyledLink>
              <StyledLink to="/" hasarrow="true">Terms and Condition</StyledLink>
            </LinksList>
          </LinkGroup>

          {/* Column 4: Social Media */}
          <LinkGroup>
            <GroupTitle>Social Media</GroupTitle>
            <LinksList>
              <StyledLink to="/" hasarrow="true">Linkedin</StyledLink>
              <StyledLink to="/" hasarrow="true">Instagram</StyledLink>
              <StyledLink to="/" hasarrow="true">Twitter</StyledLink>
              <StyledLink to="/" hasarrow="true">Github</StyledLink>
            </LinksList>
          </LinkGroup>
        </LinksGrid>
        
        <Copyright>
          All copyrights reserved for @Runmyinfra
        </Copyright>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;