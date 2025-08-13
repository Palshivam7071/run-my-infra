import React from 'react';
import styled from 'styled-components';
import { FiCheck, FiExternalLink, FiFileText } from 'react-icons/fi';

// A simple confetti component to add some celebration
const Confetti = () => (
  <>
    <div style={{ position: 'absolute', top: '20%', left: '25%', width: '8px', height: '8px', background: '#f59e0b', transform: 'rotate(20deg)', opacity: 0.8 }}></div>
    <div style={{ position: 'absolute', top: '15%', left: '70%', width: '10px', height: '10px', background: '#3b82f6', transform: 'rotate(50deg)', opacity: 0.9, borderRadius: '2px' }}></div>
    <div style={{ position: 'absolute', top: '22%', left: '80%', width: '6px', height: '6px', background: '#22c55e', opacity: 0.7 }}></div>
  </>
);

// --- Styled Components ---

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  text-align: center;
  font-family: 'Inter', sans-serif;
  padding: 32px;
  background: radial-gradient(circle, #f0f5ff 0%, #ffffff 70%);
  position: relative;
`;

const SuccessIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e0e7ff; /* indigo-100 */
  margin-bottom: 24px;
  
  svg {
    width: 40px;
    height: 40px;
    color: #4f46e5; /* indigo-600 */
  }
`;

const Title = styled.h1`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 2.25rem; /* 36px */
  font-weight: 700;
  color: #1e3a8a; /* blue-800 */
  margin: 0;
`;

const Subtitle = styled.p`
  font-size: 1.125rem; /* 18px */
  color: #475569; /* slate-600 */
  margin: 8px 0 32px 0;
`;

const DetailsCard = styled.div`
  background-color: #ffffff;
  border: 1px solid #e2e8f0; /* slate-200 */
  border-radius: 12px;
  padding: 16px 24px;
  width: 100%;
  max-width: 600px;
  text-align: left;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.05);
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f1f5f9; /* slate-100 */

  &:last-child {
    border-bottom: none;
  }
`;

const DetailLabel = styled.span`
  color: #64748b; /* slate-500 */
  font-size: 0.875rem;
`;

const DetailValue = styled.span`
  font-weight: 500;
  color: #334155; /* slate-700 */
  background-color: #f1f5f9;
  padding: 4px 8px;
  border-radius: 6px;
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 0.875rem;
`;

const LiveUrlRow = styled.div`
  background-color: #f0fdf4; /* green-50 */
  border: 1px solid #bbf7d0; /* green-200 */
  border-radius: 8px;
  padding: 12px 16px;
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const LiveUrlLink = styled.a`
  font-weight: 500;
  color: #15803d; /* green-700 */
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
`;

const NavButton = styled.button`
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
  border: 1px solid transparent;
`;

const PrimaryButton = styled(NavButton)`
  background-color: #4f46e5;
  border-color: #4f46e5;
  color: white;
  &:hover { background-color: #4338ca; }
`;

const SecondaryButton = styled(NavButton)`
  background-color: white;
  border-color: #cbd5e1; /* slate-300 */
  color: #334155; /* slate-700 */
  &:hover { background-color: #f8fafc; }
`;

const TertiaryButton = styled(NavButton)`
  background: none;
  border: none;
  color: #475569; /* slate-600 */
  &:hover { background-color: #f1f5f9; }
`;

const FooterText = styled.p`
  margin-top: 32px;
  font-size: 0.875rem;
  color: #64748b; /* slate-500 */
`;

// --- TYPE DEFINITIONS ---
interface DeploymentSuccessStepProps {
  deploymentDetails: {
    projectName: string;
    liveUrl: string;
    deployedDate: string;
  };
  onViewSite: () => void;
  onGoToDashboard: () => void;
}

// --- REACT COMPONENT ---
const DeploymentSuccessStep: React.FC<DeploymentSuccessStepProps> = ({ deploymentDetails, onViewSite, onGoToDashboard }) => {
  return (
    <Wrapper>
      <Confetti />
      <SuccessIcon>
        <FiCheck />
      </SuccessIcon>

      <Title>
        🎉 Deployment Successful!
      </Title>

      <Subtitle>Your project has been deployed successfully to AWS</Subtitle>

      <DetailsCard>
        <DetailRow>
          <DetailLabel>Project</DetailLabel>
          <DetailValue>{deploymentDetails.projectName}</DetailValue>
        </DetailRow>
        <DetailRow>
          <DetailLabel>Deployed</DetailLabel>
          <DetailValue>{deploymentDetails.deployedDate}</DetailValue>
        </DetailRow>
        <LiveUrlRow>
          <FiExternalLink size={16} style={{color: '#15803d'}}/>
          <DetailLabel style={{color: '#166534'}}>Live URL:</DetailLabel>
          <LiveUrlLink href={deploymentDetails.liveUrl} target="_blank" rel="noopener noreferrer">
            {deploymentDetails.liveUrl}
          </LiveUrlLink>
        </LiveUrlRow>
      </DetailsCard>
      
      <ButtonGroup>
        <PrimaryButton onClick={onViewSite}>
          <FiExternalLink /> View Live Site
        </PrimaryButton>
        <SecondaryButton>
          <FiFileText /> View Logs
        </SecondaryButton>
        <TertiaryButton onClick={onGoToDashboard}>
          Go to Dashboard
        </TertiaryButton>
      </ButtonGroup>

      <FooterText>
        Need to make changes? Push to your GitHub repo and your site will auto-update!
      </FooterText>
    </Wrapper>
  );
};

export default DeploymentSuccessStep;