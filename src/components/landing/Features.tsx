import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  display: flex;
  align-items:center;
  flex-direction: column;
  background: #ffffff;
  padding: 4rem 1rem;
  min-width: 1600px;
  max-height: 1174px;
  gap:500px;

  @media (min-width: 1024px) {
    flex-direction: row;
    justify-content: center;
    gap: 6rem;
    padding: 6rem 4rem;
  }
`;

const LeftColumn = styled.div`
  max-width: 450px;
  position: sticky;
  top: 0;
  align-self: flex-start;
  flex-shrink: 0;
`;

const SectionLabel = styled.p`
  position: relative;
  display: inline-flex;
  border-radius: 16px;
  padding: 5px;
  background: linear-gradient(180deg, #FFFFFF 0%, #E5E7EB 100%);
  // box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.05);
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05);

  margin-bottom: 1.5rem;
`;
const Heading = styled.h2`
  font-size: 30px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
  line-height: 1.2;

  @media (min-width: 768px) {
    font-size: 40px;
  }
`;

const SubText = styled.p`
  color: #62656cff;
  font-size: 17px;
  line-height: 1.6;
  margin-bottom: 24px;
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.span`
  background: #f2f2f2ff;
  color: #31363dff;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
`;

const RightColumn = styled.div`
  max-height: 100%;
  overflow-y: auto;
  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 500px;
  padding-left:24px;

  /* Custom scrollbar for better UI */
  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 2px;
  }

  @media (max-width: 1023px) {
    max-height: none;
    overflow: visible;
  }
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  position:relative;
  padding-left:12px;
`;

const Indicator = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 4px;
  


  &::before {
    content: '';
    width: 3px;
    height: 40px;
    background: #3da1ffff;
    border-radius: 2px;
    margin-bottom: 0px;
    opacity:2;
  }

  &::after {
    content: '';
    width: 3px;
    height: 60px;
  background: linear-gradient(to bottom, #d1d5db, transparent);

  }
`;

const FeatureContent = styled.div`
  flex: 1;
  gap:12px;
`;

const LogoImage = styled.img`
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  margin-top: 4px; /* aligns with text visually */
  border: 3px solid #F3F4F6;
  border-radius: 16px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05);

`;

const FeatureText = styled.div`
  display: flex;
  flex-direction: column;
`;

const FeatureTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 26px;
`;

const FeatureDesc = styled.p`
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
`;
const FeatureContentWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 12px;
`;


const Features: React.FC = () => {
  return (
    <Section>
      <LeftColumn>
        <SectionLabel>Features</SectionLabel>
        <Heading>
          Unlock a New Era of Operational Excellence and Innovation
        </Heading>
        <SubText>
          Unlock continuous performance and reliability with our AI-driven tools and seamless AWS operations.
        </SubText>
        <TagList>
          <Tag>Robust Security</Tag>
          <Tag>Configurable</Tag>
          <Tag>Accessibility</Tag>
          <Tag>Continuous Automation</Tag>
          <Tag>Unified Data</Tag>
        </TagList>
      </LeftColumn>

      <RightColumn>
        {[
          {
            icon: '/assets/feature.png',
            title: 'AI Agents Deploy',
            desc: 'AI agents automatically provision and configure AWS resources based on your application requirements.',
          },
          {
            icon: '/assets/feature2.png',
            title: 'CI/CD Bots',
            desc: 'Intelligent deployment pipelines that adapt and optimize based on your development patterns.',
          },
          {
            icon: '/assets/feature3.png',
            title: 'AIOps Monitoring',
            desc: 'Comprehensive monitoring with predictive analytics to prevent issues before they occur.',
          },
          {
            icon: '/assets/feature4.png',
            title: 'Cost Optimization',
            desc: 'Continuous cost analysis and automatic resource optimization to minimize your AWS spend.',
          },
          {
            icon: '/assets/feature5.png',
            title: 'Self-Healing Agents',
            desc: 'Autonomous problem resolution with automatic scaling, patching, and configuration updates.',
          },
          {
            icon: '/assets/feature6.png',
            title: 'Security Automation',
            desc: 'Continuous security monitoring with automatic compliance checks and vulnerability remediation.',
          }
        ].map((feature, idx) => (
          <FeatureItem key={idx}>
            <Indicator />
            <FeatureContentWrapper>
              <LogoImage src={feature.icon} alt={`${feature.title} icon`} />
              <FeatureText>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDesc>{feature.desc}</FeatureDesc>
              </FeatureText>
            </FeatureContentWrapper>
          </FeatureItem>

        ))}
      </RightColumn>
    </Section>
  );
};

export default Features;
