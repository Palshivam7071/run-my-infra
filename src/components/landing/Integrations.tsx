// src/components/landing/Integrations.tsx
import React from 'react';
import styled from 'styled-components';

// --- Styled Components (Rebuilt for pixel-perfect fidelity) ---

const IntegrationsSection = styled.section`
  position: relative;
  padding: 8rem 1.5rem;
  background-color: #ffffff;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 6rem;
`;

// --- Part 1: Top Content (Text + Single Image) ---
const TopContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
`;

const TextContent = styled.div`
  text-align: left;
`;

/*
 * UPDATE #1: REBUILDING THE SECTION TAG WITH A LAYERED, "BUTTON-IN-BUTTON" STYLE
 */
const SectionTag = styled.div`
  position: relative;
  display: inline-flex;
  border-radius: 16px;
  padding: 2px; /* Padding for the outer border effect */
  background: linear-gradient(180deg, #FFFFFF 0%, #E5E7EB 100%);
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 1.5rem;
`;

const SectionTagInner = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background-color: #F9FAFB;
  border-radius: 14px; /* Slightly smaller radius than the parent */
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
  font-weight: 500;
  font-size: 2.5rem;
  color: #292929;
  line-height: 1.2;
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled.p`
  font-family: 'Inter', sans-serif;
  font-size:  .92rem;
  font-weight: 600;
  color: rgba(32, 31, 31, 0.7);
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const Checklist = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: 'Inter', sans-serif;
  color: #374151;
  font-size: 1rem;
`;

/* 
 * UPDATE #2: ADJUSTING THE IMAGE FADE-OUT MASK
 */
const ImageContainer = styled.div`
  width: 100%;
  
  /* The new gradient makes the center smaller and the fade more aggressive */
  mask-image: radial-gradient(
    circle at center,
    black 30%,     /* Was 40% */
    transparent 75%  /* Was 85% */
  );

  img {
    width: 100%;
    height: auto;
  }
`;

// --- Part 2: Features Row (4-column section) ---
const FeaturesRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem 2rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

/*
 * UPDATE #3: ALIGNING FEATURE CARD CONTENT TO THE LEFT
 */
const FeatureCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* Was 'center' */
  text-align: left;         /* Was 'center' */
  gap: 1.5rem;
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 64px; 
  width: 64px;

  /* Logo images are now larger */
  img {
    height: 50px; /* Was 32px */
    width: 50px;  /* Was 32px */
  }
  margin-bottom: .2rem;

`;

const FeatureTitle = styled.h3`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  color: #111827;
  margin-bottom: -1rem;
`;

const FeatureDescription = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  color: #4B5563;
  line-height: 1.6;
  max-width:250px;
`;

// --- Data & Icons ---

/*
 * UPDATE #4: CHECK ICON IS LARGER AND HAS NO BACKGROUND
 */
const CheckIcon = () => (
    <svg width="40" height="35" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* The background <circle> element has been removed */}
        <path d="M16.5 8.5L11 14L7.5 10.5" stroke="#3C83F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const featuresData = [
    { iconSrc: '/assets/white.png', title: 'IaC Sync Integration', description: 'Sync Terraform & CloudFormation across environments effortlessly.' },
    { iconSrc: '/assets/white1.png', title: 'Smart ChatOps & Alert Sync', description: 'Drive engagement with AI chatbots and alert automation.' },
    { iconSrc: '/assets/white2.png', title: 'Auto Scaling Automation', description: 'Adjust capacity automatically with intelligent rules.' },
    { iconSrc: '/assets/white3.png', title: 'Real-Time Deployment Sync', description: 'Deploy code and infra updates in real time.' },
];

// --- Main Component ---
const Integrations: React.FC = () => {
  return (
    <IntegrationsSection>
      <Container>
        <TopContent>
          <TextContent>
            {/* The new layered tag structure is used here */}
            <SectionTag>
              <SectionTagInner>
                {/* ACTION: Update this path to your icon image */}
                <img src="/assets/SVG2.png" alt="Integration Icon" />
                <span>Integration</span>
              </SectionTagInner>
            </SectionTag>

            <SectionTitle>Effortless System Integrations</SectionTitle>
            <SectionSubtitle>Easily integrate with your DevOps stack to streamline every part of your delivery pipeline.</SectionSubtitle>
            <Checklist>
              <ListItem><CheckIcon /> GitHub Repository Integration</ListItem>
              <ListItem><CheckIcon /> AWS CodeCommit Sync Integration</ListItem>
              <ListItem><CheckIcon /> CloudFormation Template Sync</ListItem>
              <ListItem><CheckIcon /> Datadog Monitoring Integration</ListItem>
            </Checklist>
          </TextContent>
          <ImageContainer>
            <img src="/assets/Logos.png" alt="Integration partner logos" />
          </ImageContainer>
        </TopContent>

        <FeaturesRow>
          {featuresData.map((feature, i) => (
            <FeatureCard key={i}>
              <IconContainer>
                <img src={feature.iconSrc} alt={feature.title} />
              </IconContainer>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesRow>
      </Container>
    </IntegrationsSection>
  );
};

export default Integrations;