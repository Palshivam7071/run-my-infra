import React from 'react';
import styled from 'styled-components';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
  onLogout?: () => void;
  hideFooter?: boolean;
}

const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Main = styled.main`
  flex: 1;
`;

const Layout: React.FC<LayoutProps> = ({
  children,
  isAuthenticated,
  onLogout,
  hideFooter = false,
}) => {
  return (
    <LayoutContainer>
      <Navbar isAuthenticated={isAuthenticated} onLogout={onLogout} />
      <Main>{children}</Main>
      {!hideFooter && <Footer />}
    </LayoutContainer>
  );
};

export default Layout;