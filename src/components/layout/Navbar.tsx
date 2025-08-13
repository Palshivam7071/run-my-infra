import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { theme } from '../../styles/theme';
import Button from '../common/Button';

interface NavbarProps {
  isAuthenticated: boolean;
  onLogout?: () => void;
}

const NavbarContainer = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.space[4]} ${theme.space[6]};
  background-color: ${theme.colors.white};
  box-shadow: ${theme.shadows.sm};
  position: sticky;
  top: 0;
  z-index: ${theme.zIndices.sticky};
  height: 70px;
`;

const Logo = styled(Link)`
  font-size: ${theme.fontSizes.xl};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.primary};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: ${theme.space[2]};
  
  &:hover {
    text-decoration: none;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.space[6]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const NavLink = styled(Link)<{ $isActive: boolean }>`
  font-size: ${theme.fontSizes.md};
  font-weight: ${({ $isActive }) => $isActive ? theme.fontWeights.semibold : theme.fontWeights.medium};
  color: ${({ $isActive }) => $isActive ? theme.colors.primary : theme.colors.gray[700]};
  text-decoration: none;
  padding: ${theme.space[2]} 0;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${({ $isActive }) => $isActive ? '100%' : '0'};
    height: 2px;
    background-color: ${theme.colors.primary};
    transition: width 0.2s ease-in-out;
  }
  
  &:hover {
    color: ${theme.colors.primary};
    text-decoration: none;
    
    &:after {
      width: 100%;
    }
  }
`;

const AuthButtons = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.space[3]};
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: ${theme.fontSizes.xl};
  color: ${theme.colors.gray[700]};
  cursor: pointer;
  
  @media (max-width: ${theme.breakpoints.md}) {
    display: block;
  }
`;

const MobileMenu = styled.div<{ $isOpen: boolean }>`
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background-color: ${theme.colors.white};
  flex-direction: column;
  padding: ${theme.space[4]};
  box-shadow: ${theme.shadows.md};
  z-index: ${theme.zIndices.dropdown};
  
  @media (min-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const MobileNavLink = styled(Link)<{ $isActive: boolean }>`
  font-size: ${theme.fontSizes.lg};
  font-weight: ${({ $isActive }) => $isActive ? theme.fontWeights.semibold : theme.fontWeights.medium};
  color: ${({ $isActive }) => $isActive ? theme.colors.primary : theme.colors.gray[700]};
  text-decoration: none;
  padding: ${theme.space[3]} 0;
  border-bottom: 1px solid ${theme.colors.gray[200]};
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    color: ${theme.colors.primary};
    text-decoration: none;
  }
`;

const MobileAuthButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[3]};
  margin-top: ${theme.space[4]};
`;

const Navbar: React.FC<NavbarProps> = ({ isAuthenticated, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  return (
    <NavbarContainer>
      <Logo to="/">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#3B82F6" />
          <path d="M2 17L12 22L22 17" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 12L12 17L22 12" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        RunMyInfra
      </Logo>
      
      <NavLinks>
        <NavLink to="/" $isActive={isActive('/')}>
          Home
        </NavLink>
        {isAuthenticated && (
          <>
            <NavLink to="/dashboard" $isActive={isActive('/dashboard')}>
              Dashboard
            </NavLink>
            <NavLink to="/projects" $isActive={isActive('/projects')}>
              Projects
            </NavLink>
            <NavLink to="/deployments" $isActive={isActive('/deployments')}>
              Deployments
            </NavLink>
          </>
        )}
      </NavLinks>
      
      <AuthButtons>
        {isAuthenticated ? (
          <Button variant="outline" onClick={onLogout}>
            Log Out
          </Button>
        ) : (
          <>
            <Button variant="outline" as={Link} to="/login">
              Log In
            </Button>
            <Button as={Link} to="/signup">
              Sign Up
            </Button>
          </>
        )}
      </AuthButtons>
      
      <MobileMenuButton onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? '✕' : '☰'}
      </MobileMenuButton>
      
      <MobileMenu $isOpen={isMobileMenuOpen}>
        <MobileNavLink to="/" $isActive={isActive('/')} onClick={() => setIsMobileMenuOpen(false)}>
          Home
        </MobileNavLink>
        {isAuthenticated && (
          <>
            <MobileNavLink to="/dashboard" $isActive={isActive('/dashboard')} onClick={() => setIsMobileMenuOpen(false)}>
              Dashboard
            </MobileNavLink>
            <MobileNavLink to="/projects" $isActive={isActive('/projects')} onClick={() => setIsMobileMenuOpen(false)}>
              Projects
            </MobileNavLink>
            <MobileNavLink to="/deployments" $isActive={isActive('/deployments')} onClick={() => setIsMobileMenuOpen(false)}>
              Deployments
            </MobileNavLink>
          </>
        )}
        
        <MobileAuthButtons>
          {isAuthenticated ? (
            <Button variant="outline" onClick={() => {
              onLogout?.();
              setIsMobileMenuOpen(false);
            }}>
              Log Out
            </Button>
          ) : (
            <>
              <Button variant="outline" as={Link} to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                Log In
              </Button>
              <Button as={Link} to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                Sign Up
              </Button>
            </>
          )}
        </MobileAuthButtons>
      </MobileMenu>
    </NavbarContainer>
  );
};

export default Navbar;