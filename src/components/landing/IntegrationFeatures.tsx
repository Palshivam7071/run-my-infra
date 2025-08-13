// src/components/landing/IntegrationFeatures.tsx
import React from 'react';
import styled from 'styled-components';

// --- Styled Components (Built for the new 4-column section) ---

const Section = styled.section`
  background-color: #ffffff;
  padding: 4rem 1.5rem; // Padding for all screen sizes

  @media (min-width: 768px) {
    padding: 6rem 2rem;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  // This grid is responsive: 1 col on mobile, 2 on tablet, 4 on desktop
  grid-template-columns: 1fr; 
  gap: 3.5rem 2rem; // Generous row gap on mobile

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const FeatureCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center; // Center content horizontally
  text-align: center;
  gap: 1.5rem; // Space between icon, title, and text
`;

const IconCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: #FFFFFF;
  border-radius: 12px;
  // This subtle shadow and border matches the design perfectly
  border: 1px solid #F3F4F6;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.04);
`;

const FeatureTitle = styled.h3`
  font-size: 1.125rem; // 18px
  font-weight: 600; // Semi-bold
  color: #111827; // Dark text color
`;

const FeatureDescription = styled.p`
  font-size: 0.95rem; // ~15px
  color: #4B5563; // Gray text color
  line-height: 1.6;
`;

// --- SVG Icons (Placeholders - you should export the real ones from Figma) ---

// Replace these with your actual SVGs from Figma
const IacSyncIcon = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 7H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-3m-6 2L21 4m-5 0h5v5" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ChatOpsIcon = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const AutoScalingIcon = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 19V5m5 14V5M19 19V5M5 19V5m14 0h-2.7a2 2 0 0 0-1.6.8L12 10.3 9.3 5.8A2 2 0 0 0 7.7 5H5" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const RealTimeSyncIcon = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8m-2.74 9.26L3 16m15-4a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;


// --- Main Component ---

const IntegrationFeatures: React.FC = () => {
  const features = [
    {
      Icon: IacSyncIcon,
      title: 'IaC Sync Integration',
      description: 'Sync Terraform & CloudFormation across environments effortlessly.',
    },
    {
      Icon: ChatOpsIcon,
      title: 'Smart ChatOps & Alert Sync',
      description: 'Drive engagement with AI chatbots and alert automation.',
    },
    {
      Icon: AutoScalingIcon,
      title: 'Auto Scaling Automation',
      description: 'Adjust capacity automatically with intelligent rules.',
    },
    {
      Icon: RealTimeSyncIcon,
      title: 'Real-Time Deployment Sync',
      description: 'Deploy code and infra updates in real time.',
    },
  ];

  return (
    <Section>
      <Container>
        {features.map((feature, index) => (
          <FeatureCard key={index}>
            <IconCard>
              <feature.Icon />
            </IconCard>
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
          </FeatureCard>
        ))}
      </Container>
    </Section>
  );
};

export default IntegrationFeatures;