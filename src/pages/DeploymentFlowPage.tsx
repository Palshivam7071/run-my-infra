import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FiBell, FiUser, FiSun } from 'react-icons/fi';

import DeploymentLayout from '../components/deploy/DeploymentLayout';
import NewProjectStep from '../components/deploy/NewProjectStep';
import ConnectGitHubStep, { RepoSelection } from '../components/deploy/ConnectGitHubStep';
import AwsConfigStep, { AwsCredentials } from '../components/deploy/AwsConfigStep';
import AppSettingsStep, { AppSettings } from '../components/deploy/AppSettingsStep';
import DeployingStep from '../components/deploy/DeployingStep';
import DeploymentSuccessStep from '../components/deploy/DeploymentSuccessStep';

interface ProjectDetails { name: string; description: string; }
interface DeploymentResult { projectName: string; liveUrl: string; deployedDate: string; }
type DeploymentStep = 'connect_github' | 'configure_aws' | 'configure_app' | 'deploying' | 'success';

const HELP_LINKS = { credentials: '/docs/aws-credentials-guide' };

const PageContainer = styled.div` background-color: #f9fafb; min-height: 100vh; display: flex; flex-direction: column; font-family: 'Inter', sans-serif; `;
const Header = styled.header` display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem; width: 100%; box-sizing: border-box; border-bottom: 1px solid #e5e7eb; `;
const LogoContainer = styled.div` display: flex; align-items: center; gap: 0.5rem; `;
const LogoText = styled.div` font-size: 1.1rem; font-weight: 500; color: #1f2937; `;
const HeaderIcons = styled.div` display: flex; align-items: center; gap: 1.25rem; color: #6b7280; `;
const IconWrapper = styled.span` background-color: #f3f4f6; padding: 6px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; &:hover { background-color: #e5e7eb; } `;
const FiUser1 = styled.div` width: 32px; height: 32px; border-radius: 50%; background-color: #111827; color: #ffffff; cursor: pointer; display: flex; justify-content: center; align-items: center; `;
const MainContent = styled.main` flex-grow: 1; display: flex; align-items: center; justify-content: center; padding: 2rem 0; `;
const CenteredLayout = styled.div` background-color: #f9fafb; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1rem; font-family: 'Inter', sans-serif; `;

const DeploymentFlowPage: React.FC = () => {
  const navigate = useNavigate();
  const [projectDetails, setProjectDetails] = useState<ProjectDetails | null>(null);
  const [repoSelection, setRepoSelection] = useState<RepoSelection | null>(null);
  const [awsCredentials, setAwsCredentials] = useState<AwsCredentials | null>(null);
  const [appSettings, setAppSettings] = useState<AppSettings | null>(null);
  const [deploymentResult, setDeploymentResult] = useState<DeploymentResult | null>(null);
  const [currentStep, setCurrentStep] = useState<DeploymentStep>('connect_github');

  const handleGoToDashboard = useCallback(() => navigate('/dashboard'), [navigate]);
  const handleProjectCreated = useCallback((details: ProjectDetails) => setProjectDetails(details), []);
  const handleRepoSelected = useCallback((selection: RepoSelection | null) => setRepoSelection(selection), []);
  const handleGitHubNext = useCallback(() => { if (repoSelection) setCurrentStep('configure_aws'); }, [repoSelection]);

  const handleAwsValidation = useCallback(async (credentials: AwsCredentials) => {
    try {
        const response = await fetch('http://localhost:8000/api/validate-aws', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });
        return await response.json();
    } catch (error) {
        console.error("Network error during AWS validation:", error);
        return { success: false, message: 'Could not connect to the validation service.' };
    }
  }, []);

  const handleAwsConfigured = useCallback((credentials: AwsCredentials) => {
    setAwsCredentials(credentials);
    setCurrentStep('configure_app');
  }, []);
  
  const handleSaveAndDeploy = useCallback(async (settings: AppSettings) => {
    if (!projectDetails || !repoSelection || !awsCredentials) {
      return { success: false, message: "Critical configuration is missing. Please restart." };
    }
    setAppSettings(settings);
    setCurrentStep('deploying');
    try {
      const fullPayload = { projectDetails, repoSelection, awsCredentials, appSettings: settings };
      const response = await fetch('http://localhost:8000/api/deploy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullPayload),
      });
      const result = await response.json();
      if (result.success) {
        setDeploymentResult(result.data);
        setCurrentStep('success');
      } else {
        setCurrentStep('configure_app');
      }
      return result;
    } catch (error) {
      console.error("Network error during deployment:", error);
      setCurrentStep('configure_app');
      return { success: false, message: 'Could not connect to the deployment service.' };
    }
  }, [projectDetails, repoSelection, awsCredentials]);

  const handleViewSite = useCallback(() => {
    if (deploymentResult?.liveUrl) window.open(deploymentResult.liveUrl, '_blank', 'noopener,noreferrer');
  }, [deploymentResult]);

  const handleBack = useCallback(() => {
    if (currentStep === 'configure_aws') setCurrentStep('connect_github');
    if (currentStep === 'configure_app') setCurrentStep('configure_aws');
  }, [currentStep]);

  const handleStepClick = useCallback((stepNumber: number) => {
    const isGithubDone = !!repoSelection;
    const isAwsDone = !!awsCredentials;
    if (stepNumber === 1) setCurrentStep('connect_github');
    if (stepNumber === 2 && isGithubDone) setCurrentStep('configure_aws');
    if (stepNumber === 3 && isGithubDone && isAwsDone) setCurrentStep('configure_app');
  }, [repoSelection, awsCredentials]);

  const getStepNumber = (): number => {
    switch (currentStep) {
      case 'connect_github': return 1;
      case 'configure_aws': return 2;
      case 'configure_app': return 3;
      case 'deploying': return 4;
      case 'success': return 4;
      default: return 1;
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'connect_github':
        return <ConnectGitHubStep onRepoSelect={handleRepoSelected} onNext={handleGitHubNext} onBackToDashboard={handleGoToDashboard} />;
      case 'configure_aws':
        return <AwsConfigStep helpLinks={HELP_LINKS} onValidate={handleAwsValidation} onConfigured={handleAwsConfigured} onBack={handleBack} />;
      case 'configure_app':
        return <AppSettingsStep detectedType="React" repoName={repoSelection?.repository ?? ''} onSaveAndDeploy={handleSaveAndDeploy} onBack={handleBack} />;
      case 'deploying':
        return <DeployingStep />;
      case 'success':
        return <DeploymentSuccessStep deploymentDetails={deploymentResult!} onViewSite={handleViewSite} onGoToDashboard={handleGoToDashboard} />;
      default:
        return null;
    }
  };

  if (!projectDetails) {
    return (
      <PageContainer>
        <Header>
            <LogoContainer>
                <img src="/assets/carbon_deployment-pattern.png" alt="Run My Infra Logo" width={32} height={32}/>
                <LogoText>runmyinfra</LogoText>
            </LogoContainer>
            <HeaderIcons>
                <IconWrapper><FiBell size={20} /></IconWrapper>
                <FiUser1><FiUser size={20} /></FiUser1>
                <IconWrapper><FiSun size={20} /></IconWrapper>
            </HeaderIcons>
        </Header>
        <MainContent>
            <NewProjectStep onContinue={handleProjectCreated} onClose={handleGoToDashboard} />
        </MainContent>
      </PageContainer>
    );
  }

  if (currentStep === 'deploying' || currentStep === 'success') {
    return <CenteredLayout>{renderCurrentStep()}</CenteredLayout>;
  }
  
  return <DeploymentLayout currentStep={getStepNumber()} onStepClick={handleStepClick}>{renderCurrentStep()}</DeploymentLayout>;
};

export default DeploymentFlowPage;