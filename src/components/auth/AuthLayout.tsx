import React from 'react';
import styled from 'styled-components';

const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <Container>
    <Logo src="/assets/carbon_deployment-pattern.png" alt="logo" />
    <Card>{children}</Card>
  </Container>
);

export default AuthLayout;

const Container = styled.div`
  background: #f9fafb;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Logo = styled.img`
  width: 120px;
  margin-bottom: 32px;
`;

const Card = styled.div`
  background: white;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
`;
