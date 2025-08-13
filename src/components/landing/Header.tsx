import React from 'react';
import styled from 'styled-components';
// Using an icon from a library is a common practice. 
// You can replace this with your own SVG component or an <img> tag.
import { HiOutlineShare } from 'react-icons/hi2';

const HeaderContainer = styled.header`
  position: sticky;
  top: 16px; /* Gives space from the top of the viewport */
  left: 0;
  right: 0;
  
  /* Responsive width and centering */
  width: 90%;
  max-width: 1240px;
  margin: 0 auto;
  
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 24px;
  
  background: #ffffff;
  border: 1px solid #e5e7eb; /* Light border */
  border-radius: 22px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); /* Softer shadow */
  
  box-sizing: border-box;
  z-index: 1000;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LogoIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #3b82f6; /* Blue color for the icon */
  
  svg {
    width: 28px;
    height: 28px;
  }
`;

const LogoText = styled.span`
  font-size: 22px;
  font-weight: 500; /* Bolder to match the design */
  color: #1f2937;
`;

const Nav = styled.nav`
  display: flex;
  gap: 40px; /* Increased gap for better spacing */

  /* This part can be used for mobile responsiveness */
  @media (max-width: 768px) {
    display: none;
  }

  a {
    font-size: 16px;
    font-weight: 600;
    color: #4b5563; /* Medium grey for nav links */
    text-decoration: none;
    transition: color 0.2s ease-in-out;

   
  }
`;

const CTAButton = styled.button`
  position: relative;
  overflow: hidden;
    background: linear-gradient(
  180deg,
  rgba(0, 128, 255, 0.3) 0%,
  rgba(0, 128, 255, 0.5) 60%,
  rgba(0, 128, 255, 0.7) 100%
);




  border: 5px solid #f3f4f6;
  border-radius: 16px;
  padding: 16px 32px;
  backdrop-filter: blur(5px);
  box-shadow:
    0px 4px 10px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(0, 0, 0, 0.05);

  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  font-weight: 400;
  color: #ffffffff;
  cursor: pointer;
  transition: all 0.3s ease;

  
`;


const Header = () => {
  return (
    <HeaderContainer>
      <Logo>
        {/* You can replace this with your actual logo, e.g., <img src="/logo.svg" /> */}
        <LogoIcon>
          <img src="/assets/carbon_deployment-pattern.png" alt=""  />
        </LogoIcon>
        <LogoText>runmyinfra</LogoText>
      </Logo>
      <Nav>
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#integrations">Integration</a>
        <a href="#testimonials">Testimonials</a>
      </Nav>
      <CTAButton>Start Free</CTAButton>
    </HeaderContainer>
  );
};

export default Header;