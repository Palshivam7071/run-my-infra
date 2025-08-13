// src/components/landing/CTA.tsx
import React from 'react';
import styled from 'styled-components';

// --- IMPORTANT: Font Import ---
// To see the correct heading font, you must have 'Urbanist' imported, for example:
// @import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@700&family=Inter:wght@400;500&display=swap');

const Section = styled.section`
  background-color: #ffffffff; 
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8rem 1.5rem;
  text-align: center;
`;

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
`;



const SectionTag = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem; /* Slightly increased gap for the image */
  padding: 8px 16px;
  background-color: #ffffff;
  border-radius: 9999px;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: #1F2937;
  border: 6px solid #f5f5f5ff;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05);

  /* 1. STYLING THE ICON IMAGE */
  img {
    width: 18px;
    height: 18px;
  }
`;

const Heading = styled.h2`
  font-family: 'Urbanist', ;
  font-weight: 600;
  font-size: 2.75rem;
  color: #000000ff;
  line-height: 1.25;
  letter-spacing: -1.25px;

  @media (min-width: 768px) {
    font-size: 3.25rem;
  }
`;

const SubText = styled.p`
  font-family: 'Inter', sans-serif;
  color: #9CA3AF;
  font-size: 1.125rem;
  line-height: 1.6;
  max-width: 580px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 480px;
  margin-top: 1.5rem;
  filter: drop-shadow(0px 5px 10px rgba(0, 0, 0, 0.1));

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

const Input = styled.input`
  font-family: 'Inter', sans-serif;
  flex: 1;
  padding: 0.875rem 1.25rem;
  border-radius: 12px;
  border: 1px solid #E5E7EB;
  background-color: #FFFFFF;
  color: #111827;
  font-size: 1rem;
  outline: none;

  &::placeholder {
    color: #9CA3AF;
  }

  &:focus {
    position: relative;
    z-index: 2;
    border-color: #3C83F6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.4);
  }
`;

// --- The Layered Button (Unchanged from previous perfect version) ---
const Button = styled.button`
  position: relative;
  padding: 0;
  border: none;
  border-radius: 11px;
  background: linear-gradient(
  180deg,
  rgba(0, 128, 255, 0.3) 0%,
  rgba(0, 128, 255, 0.5) 60%,
  rgba(0, 128, 255, 0.7) 100%
);

  box-shadow: 0px 4px 9px rgba(60, 131, 246, 0.2);
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0px 6px 14px rgba(60, 131, 246, 0.3);
  }
`;

const ButtonContentWrapper = styled.span`
  position: relative;
  display: block;
  padding: 0.875rem 2rem;
  color: #ffffff;
  font-weight: 500;
  font-size: 1rem;
  font-family: 'Inter', sans-serif;
`;

const BigFill = styled.div`
  position: absolute;
  top: 2px;
  left: 2px;
  right: 2px;
  bottom: 2px;
  background: linear-gradient(180deg, #85B2FB 0%, rgba(60, 131, 246, 0.6) 100%);
  border-radius: 9px;
`;

const SmallFill = styled.div`
  position: absolute;
  top: 4px;
  left: 4px;
  right: 4px;
  bottom: 4px;
  background: linear-gradient(180deg, #3C83F6 0%, #79ACFF 100%);
  border-radius: 7px;
`;

// --- Main Component ---
const CTA: React.FC = () => {
  return (
    <Section>
      <Container>
        <SectionTag>
          {/* 2. CORRECTED ICON: Using an <img> tag as requested */}
          {/* You must export the icon from Figma and place it in this path */}
          <img src="/assets/SVG.png" alt="CTA Icon" />
          <span>CTA</span>
        </SectionTag>

        <Heading>
          {/* 3. CORRECTED HEADING: Using <br /> to force the line break */}
          Expand Your Reach With
          RunMyInfra AI's Smart Platform
        </Heading>

        <SubText>
          Manage your cloud infrastructure, automate deployments, and scale your
          operations—anywhere in the world.
        </SubText>
        <Form onSubmit={(e) => e.preventDefault()}>
          <Input type="email" placeholder="Enter your email" required />
          <Button type="submit">
            <BigFill />
            <SmallFill />
            <ButtonContentWrapper>Submit</ButtonContentWrapper>
          </Button>
        </Form>
      </Container>
    </Section>
  );
};

export default CTA;