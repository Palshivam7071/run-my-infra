// src/components/landing/Process.tsx
import React from 'react';
import styled from 'styled-components';

// --- Styled Components (Rebuilt for pixel-perfect fidelity) ---

const ProcessSection = styled.section`
  position: relative;
  padding: 8rem 1.5rem;
  background-color: #ffffff;
  overflow: hidden;
`;

// --- Background Elements ---
const DotsBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F3F4F6' fill-opacity='0.6' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3C/g%3E%3C/svg%3E");
`;

// --- Content Containers ---
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center; /* Center the header */
  gap: 4rem;
`;

/* FIX #4: Header text is now centered */
const SectionHeader = styled.div`
  text-align: center;
`;

const SectionTag = styled.div`
  position: relative;
  display: inline-flex;
  border-radius: 16px;
  padding: 2px;
  background: linear-gradient(180deg, #FFFFFF 0%, #E5E7EB 100%);
  // box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.05);
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05);

  margin-bottom: 1.5rem;
`;

const SectionTagInner = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background-color: #F9FAFB;
  border-radius: 14px;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: #000000ff;

  img {
    width: 18px;
    height: 18px;
  }
`;

const SectionTitle = styled.h2`
  font-family: 'Urbanist', sans-serif;
  font-weight: 700;
  font-size: 3rem;
  color: #292929;
  line-height: 1.2;
  margin-bottom: 1.5rem;
`;

const SectionSubtitle = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;
  color: rgba(41, 41, 41, 0.7);
  line-height: 1.6;
  max-width: 500px;
  margin: 0 auto; /* Center the subtitle text block */
`;

/* 
 * FIX #1 & #2: A new container to create the 3-column layout (Swirl | Steps | Swirl)
 */
const MainContentContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  width: 100%;
`;

const SideImageContainer = styled.div`
  flex: 1;
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    align-items: stretch; /* Match StepsContainer height */
    justify-content: center;
  }

  img {
    height: 100%; /* Image will match parent height */
    width: auto;
    object-fit: contain;
    display: block;
  }
`;


/* The central column of step cards */
const StepsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;

  @media (min-width: 768px) {
    max-width: 400px;
    margin: 0 auto;
  }
`;


// --- The Layered Step Card ---
const StepCard = styled.div`
  position: relative;
  overflow: hidden;
  background: rgba(249, 250, 251, 0.5);
  border: 5px solid #F3F4F6;
  border-radius: 16px;
  padding: 2rem;
  backdrop-filter: blur(5px);
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05);

`;

const CardContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
`;

const StepNumber = styled.div`
  position: absolute;
  top: -10px;
  right: 10px;
  font-family: 'Urbanist', sans-serif;
  font-weight: 800;
  font-size: 7rem;
  line-height: 1;
  color: #EFF6FF;
  z-index: 0;
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px; /* Rounded square, not circle */
  background-color: #EFF6FF;
`;

const StepTitle = styled.h3`
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: #292929;
`;

const StepDescription = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  color: rgba(41, 41, 41, 0.8);
  line-height: 1.6;
`;

// --- Data and Icons ---
const ProcessIcon = () => <img src="/assets/SVG3.png" alt="Process Icon" />;

/* 
 * FIX #3: The corrected icon, hand-tuned to match the design.
 */
const CardIcon = () => (
              <img src="/assets/white4.png" alt="" />

);


const stepsData = [
  { title: "Create Account", description: "Create your account and instantly access your smart inventory dashboard." },
  { title: "Sync Your Inventory", description: "Add items, sync stock, and connect your existing systems in one place." },
  { title: "Launch Your Operations", description: "Track orders, manage shipments, and streamline deliveries—effortlessly." },
];

// --- Main Component ---
const Process: React.FC = () => {
  return (
    <ProcessSection>
      <Container>
        <SectionHeader>
          <SectionTag>
            <SectionTagInner>
              <ProcessIcon />
              <span>Process</span>
            </SectionTagInner>
          </SectionTag>
          <SectionTitle>Get Started in 3 Simple Steps</SectionTitle>
          <SectionSubtitle>Sign in now, deploy your code, and manage your cloud infrastructure instantly.</SectionSubtitle>
        </SectionHeader>

        <MainContentContainer>
          <SideImageContainer>
            {/* ACTION: Update this path to your left swirl image */}
            <img src="/assets/Left Glow.png" alt="" />
          </SideImageContainer>
          
          <StepsContainer>
            {stepsData.map((step, index) => (
              <StepCard key={index}>
                <StepNumber>{index + 1}</StepNumber>
                <CardContent>
                  <CardIcon />
                  <StepTitle>{step.title}</StepTitle>
                  <StepDescription>{step.description}</StepDescription>
                </CardContent>
              </StepCard>
            ))}
          </StepsContainer>

          <SideImageContainer>
            {/* ACTION: Update this path to your right swirl image */}
            <img src="/assets/Right Glow.png" alt="" />
          </SideImageContainer>
        </MainContentContainer>
      </Container>
    </ProcessSection>
  );
};

export default Process;