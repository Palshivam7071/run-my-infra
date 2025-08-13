import React from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';

// --- ICONS ---
import {
  FiHome, FiBox, FiSend, FiCreditCard, FiSettings, FiLogOut
} from 'react-icons/fi';
import { IoCubeOutline } from 'react-icons/io5';

// --- STYLED COMPONENTS ---
const theme = {
  colors: {
    primary: '#3B82F6', primaryLight: '#EBF0FF', white: '#FFFFFF', gray100: '#F3F4F6',
    gray200: '#E5E7EB', gray500: '#6B7280', gray900: '#111827',
  },
  spacing: { '1': '4px', '2': '8px', '3': '12px', '6': '24px', '8': '32px' },
  radii: { md: '6px' },
  fontWeights: { medium: 500, bold: 700 }
};

const SidebarContainer = styled.aside`
  width: 256px;
  background-color: ${theme.colors.white};
  border-right: 1px solid ${theme.colors.gray200};
  display: flex;
  flex-direction: column;
  padding: ${theme.spacing[6]};
  flex-shrink: 0; // Prevents sidebar from shrinking
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  font-size: 20px;
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray900};
  margin-bottom: ${theme.spacing[8]};
  text-decoration: none;
  svg { color: ${theme.colors.primary}; }
`;

const Nav = styled.nav`
  flex-grow: 1;
`;

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[1]};
`;

const NavItem = styled.li<{ isActive: boolean }>`
  a {
    display: flex;
    align-items: center;
    gap: ${theme.spacing[3]};
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    border-radius: ${theme.radii.md};
    text-decoration: none;
    font-weight: ${theme.fontWeights.medium};
    color: ${props => props.isActive ? theme.colors.gray900 : theme.colors.gray500};
    background-color: ${props => props.isActive ? theme.colors.primaryLight : 'transparent'};
    transition: all 0.2s ease-in-out;
    &:hover {
      background-color: ${theme.colors.gray100};
      color: ${theme.colors.gray900};
    }
  }
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  width: 100%;
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: transparent;
  border: none;
  border-radius: ${theme.radii.md};
  font-size: 16px;
  font-family: 'Inter', sans-serif;
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.gray500};
  cursor: pointer;
  
  &:hover {
    background-color: ${theme.colors.gray100};
    color: ${theme.colors.gray900};
  }
`;

// --- The Sidebar Component ---
const Sidebar: React.FC = () => {
  const location = useLocation();

  const isPathActive = (path: string) => {
    if (path === '/projects') {
      return location.pathname.startsWith('/projects');
    }
    return location.pathname === path;
  };

  const navLinks = [
    { to: "/dashboard", icon: <FiHome />, label: "Home" },
    { to: "/projects", icon: <FiBox />, label: "My Projects" },
    { to: "/deployments", icon: <FiSend />, label: "Deployments" },
    { to: "/credits", icon: <FiCreditCard />, label: "Credits" },
    { to: "/billing", icon: <FiCreditCard />, label: "Plans & Billing" },
    { to: "/settings", icon: <FiSettings />, label: "Settings" },
  ];

  return (
    <SidebarContainer>
      <Logo to="/">
        <IoCubeOutline size={28} />
        runmyinfra
      </Logo>
      <Nav>
        <NavList>
          {navLinks.map((link) => (
            <NavItem key={link.to} isActive={isPathActive(link.to)}>
              <Link to={link.to}>{link.icon} {link.label}</Link>
            </NavItem>
          ))}
        </NavList>
      </Nav>
      <LogoutButton><FiLogOut /> Logout</LogoutButton>
    </SidebarContainer>
  );
};

export default Sidebar;