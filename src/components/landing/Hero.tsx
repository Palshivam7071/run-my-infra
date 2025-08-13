import React from 'react';
// The 'css' helper is needed for complex conditional styles in styled-components
import styled, { css } from 'styled-components';
import { HiOutlineSparkles } from 'react-icons/hi2';

// --- STYLED COMPONENTS ---

const HeroWrapper = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #f9fafb;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 140px 20px 0;
  box-sizing: border-box;
`;

const TopContent = styled.div`
  /* This is the anchor for the glow effect */
  position: relative; 
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  z-index: 1; // Ensures this content block is in a new stacking context
`;

// The glow is an image positioned absolutely BEHIND the other elements in TopContent
const GlowEffect = styled.img`
  position: absolute;
  top: 0px;
  left: 50%;
  transform: translateX(-50%);
  width: 650px;
  max-width: none;
  height: 400px;
  pointer-events: none;
  z-index: -1;

  /* Fade out sides using a CSS mask */
  mask-image: linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%);
  mask-repeat: no-repeat;
  mask-size: 100% 100%;

  /* For better browser support */
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%);
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
`;


const PoweredByPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #ffffff;
  border: 4px solid #e5e7eb;
  border-radius: 999px;
  padding: 6px 14px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05);

  margin-bottom: 24px;
  
  span {
    font-size: 14px;
    font-weight: 500;
    color: #374151;
  }
  svg {
    width: 18px;
    height: 18px;
    color: #3b82f6;
  }
`;

const Title = styled.h1`
  font-size: 100px;
  line-height: 1.1;
  color: #111827;
  font-weight: 600;
  letter-spacing: -0.025em;
  margin: 0;
`;

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 20px;
  line-height: 1.6;
  max-width: 800px;
  margin: 24px 0 0 0;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 40px;
`;

const Button = styled.button<{ variant?: 'secondary' | 'contact' }>`
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  padding: 16px 32px;
  font-weight: 400;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: ${({ theme }) => theme.fonts.body};
  border: 5px solid #f3f4f6;
  backdrop-filter: blur(5px);
  box-shadow:
    0px 4px 10px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(0, 0, 0, 0.05);

  ${({ variant }) => {
    switch (variant) {
      case 'secondary':
        return css`
          background-color: #ffffff;
          color: #374151;
          border: 1px solid #d1d5db;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        `;
      case 'contact':
        return css`
          background: linear-gradient(
            180deg,
            rgba(92, 0, 183, 0.3) 0%,
            rgba(169, 92, 246, 0.5) 60%,
            rgba(24, 4, 45, 0.7) 100%
          );
          color: #ffffff;
        `;
      default:
        return css`
          background: linear-gradient(
            180deg,
            rgba(0, 128, 255, 0.3) 0%,
            rgba(0, 128, 255, 0.5) 60%,
            rgba(0, 128, 255, 0.7) 100%
          );
          color: #ffffff;
        `;
    }
  }}

  &:hover {
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  }
`;

const TrustedByWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: 64px;
`;

const TrustedLabel = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #9ca3af;
`;

const LogosContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
  
  /* Fades out logos on the left and right edges */
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 25%,
    black 75%,
    transparent 100%
  );
`;

const LogoImage = styled.img`
  height: 24px;
  filter: grayscale(100%);
  opacity: 1;
`;

const DashboardImageContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin-top: 64px;
  filter: drop-shadow(0px -10px 40px rgba(0, 0, 0, 0.08));

  /* Fades the image visibility towards the bottom */
  mask-image: linear-gradient(to bottom, black 65%, transparent 100%);
`;

const DashboardImage = styled.img`
  width: 100%;
  display: block;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
`;


// --- REACT COMPONENT ---

const Hero: React.FC = () => {
  return (
    <HeroWrapper>
      <TopContent>
        {/* The GlowEffect is the first child, so z-index: -1 places it behind its siblings */}
        <GlowEffect src="/assets/glow.png" alt="" />
        
        <PoweredByPill>
          <HiOutlineSparkles />
          <span>Powered by AI Agents</span>
        </PoweredByPill>
        
        <Title>
          Let AI Run Your<br /> DevOps On AWS
        </Title>
        <Subtitle>
          Empower your AWS environment with AI-driven automation for deployments,
          monitoring, and incident response—effortlessly.
        </Subtitle>
        
        <ButtonGroup>
          <Button>Start Free Trial</Button>
          <Button variant="secondary">Contact Us</Button>
        </ButtonGroup>

        <TrustedByWrapper>
          <TrustedLabel>Trusted by:</TrustedLabel>
          <LogosContainer>
            <LogoImage src="/assets/Graphol.png" alt="Grapho" />
            <LogoImage src="/assets/vectra.png" alt="Vectra" />
            <LogoImage src="/assets/signum.png" alt="Signum" />
            <LogoImage src="/assets/vectra.png" alt="Vectra" />
            <LogoImage src="/assets/optimal.png" alt="Optimal" />
            <LogoImage src="/assets/zepfast.png" alt="Zapfast" />
            <LogoImage src="/assets/optimal.png" alt="Optimal" />

          </LogosContainer>
        </TrustedByWrapper>
      </TopContent>

      <DashboardImageContainer>
        <DashboardImage src="/assets/Dashboard Container.png" alt="Dashboard preview of RunMyInfra" />
      </DashboardImageContainer>
    </HeroWrapper>
  );
};

export default Hero;