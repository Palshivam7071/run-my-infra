import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { theme } from '../../styles/theme';

const FooterContainer = styled.footer`
  background-color: ${theme.colors.gray[800]};
  color: ${theme.colors.gray[300]};
  padding: ${theme.space[10]} ${theme.space[6]} ${theme.space[6]};
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.space[8]};
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const FooterLogo = styled(Link)`
  font-size: ${theme.fontSizes.xl};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.white};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: ${theme.space[2]};
  margin-bottom: ${theme.space[4]};
  
  &:hover {
    text-decoration: none;
    color: ${theme.colors.white};
  }
`;

const FooterDescription = styled.p`
  font-size: ${theme.fontSizes.sm};
  line-height: ${theme.lineHeights.normal};
  margin-bottom: ${theme.space[4]};
  max-width: 300px;
`;

const FooterHeading = styled.h4`
  font-size: ${theme.fontSizes.md};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.white};
  margin-bottom: ${theme.space[4]};
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterLink = styled.li`
  margin-bottom: ${theme.space[2]};
  
  a {
    color: ${theme.colors.gray[300]};
    text-decoration: none;
    font-size: ${theme.fontSizes.sm};
    transition: color 0.2s ease-in-out;
    
    &:hover {
      color: ${theme.colors.white};
      text-decoration: none;
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${theme.space[3]};
  margin-top: ${theme.space[2]};
`;

const SocialLink = styled.a`
  color: ${theme.colors.gray[300]};
  font-size: ${theme.fontSizes.lg};
  transition: color 0.2s ease-in-out;
  
  &:hover {
    color: ${theme.colors.white};
  }
`;

const BottomBar = styled.div`
  max-width: 1200px;
  margin: ${theme.space[8]} auto 0;
  padding-top: ${theme.space[4]};
  border-top: 1px solid ${theme.colors.gray[700]};
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    gap: ${theme.space[4]};
    text-align: center;
  }
`;

const Copyright = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[400]};
  margin: 0;
`;

const BottomLinks = styled.div`
  display: flex;
  gap: ${theme.space[4]};
  
  a {
    font-size: ${theme.fontSizes.sm};
    color: ${theme.colors.gray[400]};
    text-decoration: none;
    
    &:hover {
      color: ${theme.colors.white};
      text-decoration: underline;
    }
  }
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterColumn>
          <FooterLogo to="/">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#3B82F6" />
              <path d="M2 17L12 22L22 17" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            RunMyInfra
          </FooterLogo>
          <FooterDescription>
            Simplify your infrastructure management with our powerful platform. Deploy, monitor, and scale your applications with ease.
          </FooterDescription>
          <SocialLinks>
            <SocialLink href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </SocialLink>
            <SocialLink href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </SocialLink>
            <SocialLink href="#" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </SocialLink>
          </SocialLinks>
        </FooterColumn>
        
        <FooterColumn>
          <FooterHeading>Product</FooterHeading>
          <FooterLinks>
            <FooterLink>
              <Link to="/features">Features</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/pricing">Pricing</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/documentation">Documentation</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/releases">Releases</Link>
            </FooterLink>
          </FooterLinks>
        </FooterColumn>
        
        <FooterColumn>
          <FooterHeading>Company</FooterHeading>
          <FooterLinks>
            <FooterLink>
              <Link to="/about">About Us</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/careers">Careers</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/blog">Blog</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/contact">Contact</Link>
            </FooterLink>
          </FooterLinks>
        </FooterColumn>
        
        <FooterColumn>
          <FooterHeading>Resources</FooterHeading>
          <FooterLinks>
            <FooterLink>
              <Link to="/community">Community</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/help-center">Help Center</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/status">Status</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/webinars">Webinars</Link>
            </FooterLink>
          </FooterLinks>
        </FooterColumn>
      </FooterContent>
      
      <BottomBar>
        <Copyright>© {new Date().getFullYear()} RunMyInfra. All rights reserved.</Copyright>
        <BottomLinks>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </BottomLinks>
      </BottomBar>
    </FooterContainer>
  );
};

export default Footer;