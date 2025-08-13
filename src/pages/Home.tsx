// src/pages/Home.js
import React from 'react';
import styled from 'styled-components';

// Import all the new section components
import Header from '../components/landing/Header';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Steps from '../components/landing/Steps';
import Integrations from '../components/landing/Integrations';
import Faq from '../components/landing/Faq';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';

const PageWrapper = styled.div`
  background-color: #FCFCFC; // A very light gray, almost white
  color: #111827; // Default text color
`;

const Home = () => {
  return (
    <PageWrapper>
      <main>
        <Header />
        <Hero />
        <Features />
        <Steps />
        <Integrations />
        <Faq />
        <CTA />
      </main>
      <Footer />
    </PageWrapper>
  );
};

export default Home;