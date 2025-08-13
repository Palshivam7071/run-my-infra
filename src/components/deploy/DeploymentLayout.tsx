import React from 'react';
import styled, { css } from 'styled-components';
import { FiGitBranch, FiSettings, FiCloud, FiCheck } from 'react-icons/fi';
import { FaRocket } from 'react-icons/fa';

// --- Type Definitions ---
export interface DeploymentLayoutProps {
  children: React.ReactNode;
  currentStep: number;
  onStepClick: (stepNumber: number) => void;
}

// --- Styled Components ---
const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #F9FAFB;
  font-family: 'Inter', sans-serif;
`;
const Sidebar = styled.aside`
  width: 22rem;
  background-color: #FFFFFF;
  border-right: 1px solid #E5E7EB;
  padding: 2rem;
  display: flex;
  flex-direction: column;
`;
const SidebarHeader = styled.div`
  margin-bottom: 3.5rem;
`;
const DeployAppTitle = styled.h1`
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin: 0;
`;
const DeployAppSubtitle = styled.p`
  font-size: 0.875rem;
  color: #6B7280;
  margin: 0.25rem 0 0 0;
`;
const StepList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;
const StepItem = styled.li`
  display: flex;
  position: relative;
  padding-bottom: 2.5rem;
  background: transparent;
  border: none;
  width: 100%;
  text-align: left;
  z-index: 1;

  &:not([aria-disabled="true"]) {
    cursor: pointer;
  }
  
  &[aria-disabled="true"] {
    cursor: not-allowed;
    h3, p, svg {
        color: #9ca3af !important;
        opacity: 0.8;
    }
  }
`;
const StepConnector = styled.div`
  position: absolute;
  left: 1rem;
  top: 2.5rem;
  bottom: 0;
  width: 2px;
  background-color: #E5E7EB;
  z-index: 0;
`;
const StepCircle = styled.div<{ $isActive?: boolean; $isCompleted?: boolean; }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  font-weight: 500;
  z-index: 1;
  flex-shrink: 0;
  transition: all 0.2s ease-in-out;
  
  ${(props) => props.$isActive && css`
    background-color: #3B82F6;
    color: white;
    border: 1px solid #3B82F6;
  `}
  
  ${(props) => props.$isCompleted && css`
    background-color: #E5E7EB;
    color: #4B5563;
    border: 1px solid #E5E7EB;
  `}
  
  ${(props) => !props.$isActive && !props.$isCompleted && css`
    background-color: white;
    color: #4B5563;
    border: 1px solid #E5E7EB;
  `}
`;
const StepTextGroup = styled.div`
  margin-left: 1rem;
`;
const StepTitleText = styled.h3`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 1rem;
  color: #374151;
  margin: 0 0 0.25rem 0;
`;
const StepSubtitleText = styled.p`
  font-size: 0.875rem;
  color: #6B7280;
  margin: 0;
`;
const SidebarFooter = styled.div`
  margin-top: auto;
`;
const ProgressBar = styled.div`
  width: 100%;
  background-color: #E5E7EB;
  height: 4px;
  border-radius: 2px;
  overflow: hidden;
`;
const ProgressFill = styled.div<{ progress: number }>`
  width: ${props => props.progress}%;
  height: 100%;
  background-color: #3B82F6;
  transition: width 0.3s ease-in-out;
`;
const ProgressText = styled.p`
  font-size: 0.875rem;
  color: #6B7280;
  margin: 0 0 0.5rem 0;
`;
const MainContent = styled.main`
  flex: 1;
  padding: 2.5rem 4rem;
  overflow-y: auto;
`;

// --- React Component ---
const DeploymentLayout: React.FC<DeploymentLayoutProps> = ({ children, currentStep, onStepClick }) => {
  const steps = [
    { title: 'Choose source', subtitle: 'Connect GitHub repository', icon: <FiGitBranch /> },
    { title: 'Configure AWS', subtitle: 'Set up AWS credentials', icon: <FiCloud /> },
    { title: 'App settings', subtitle: 'Configure deployment options', icon: <FiSettings /> },
    { title: 'Review and Launch', subtitle: 'Deploy your application', icon: <FaRocket /> }
  ];

  const progress = (currentStep / steps.length) * 100;

  return (
    <LayoutWrapper>
      <Sidebar>
        <SidebarHeader>
          <DeployAppTitle>Deploy your app</DeployAppTitle>
          <DeployAppSubtitle>Follow these steps to deploy your application</DeployAppSubtitle>
        </SidebarHeader>
        <StepList>
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === currentStep;
            const isCompleted = stepNumber < currentStep;
            const isDisabled = !isActive && !isCompleted;

            return (
              <StepItem
                key={step.title}
                onClick={() => !isDisabled && onStepClick(stepNumber)}
                aria-disabled={isDisabled}
              >
                <StepCircle $isActive={isActive} $isCompleted={isCompleted}>
                  {isCompleted ? <FiCheck /> : stepNumber}
                </StepCircle>
                <StepTextGroup>
                  <StepTitleText>
                    {React.cloneElement(step.icon, { size: 20 })}
                    <span>{step.title}</span>
                  </StepTitleText>
                  <StepSubtitleText>{step.subtitle}</StepSubtitleText>
                </StepTextGroup>
                {stepNumber < steps.length && <StepConnector />}
              </StepItem>
            );
          })}
        </StepList>
        <SidebarFooter>
            <ProgressText>Step {currentStep} of {steps.length}</ProgressText>
            <ProgressBar>
                <ProgressFill progress={progress}/>
            </ProgressBar>
        </SidebarFooter>
      </Sidebar>
      <MainContent>
        {children}
      </MainContent>
    </LayoutWrapper>
  );
};

export default DeploymentLayout;