import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../styles/theme';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Layout from '../components/layout/Layout';

const PageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: ${theme.space[8]} ${theme.space[4]};
`;

const PageHeader = styled.div`
  margin-bottom: ${theme.space[6]};
`;

const PageTitle = styled.h1`
  font-size: ${theme.fontSizes['2xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  margin: 0 0 ${theme.space[2]} 0;
`;

const PageDescription = styled.p`
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.gray[500]};
  margin: 0;
`;

const FormSection = styled.div`
  margin-bottom: ${theme.space[6]};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[800]};
  margin: 0 0 ${theme.space[4]} 0;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.space[4]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const FormRow = styled.div`
  margin-bottom: ${theme.space[4]};
`;

const RadioGroup = styled.div`
  display: flex;
  gap: ${theme.space[4]};
  margin-bottom: ${theme.space[4]};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.space[2]};
  }
`;

const RadioOption = styled.label<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  padding: ${theme.space[3]} ${theme.space[4]};
  border: 1px solid ${({ $isSelected }) => $isSelected ? theme.colors.primary : theme.colors.gray[200]};
  border-radius: ${theme.radii.md};
  background-color: ${({ $isSelected }) => $isSelected ? `rgba(59, 130, 246, 0.05)` : theme.colors.white};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${theme.colors.primary};
  }
  
  input {
    margin-right: ${theme.space[3]};
  }
`;

const EnvironmentBadge = styled.span<{ $environment: string }>`
  display: inline-flex;
  align-items: center;
  padding: ${theme.space[1]} ${theme.space[2]};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.medium};
  text-transform: uppercase;
  margin-left: ${theme.space[2]};
  
  ${({ $environment }) => {
    switch ($environment) {
      case 'development':
        return `
          background-color: ${theme.colors.gray[100]};
          color: ${theme.colors.gray[700]};
        `;
      case 'staging':
        return `
          background-color: rgba(59, 130, 246, 0.1);
          color: ${theme.colors.primary};
        `;
      case 'production':
        return `
          background-color: rgba(16, 185, 129, 0.1);
          color: ${theme.colors.success};
        `;
      default:
        return '';
    }
  }}
`;

const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${theme.space[3]};
  margin-top: ${theme.space[6]};
`;

const NewDeployment: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Form state
  const [version, setVersion] = useState('');
  const [environment, setEnvironment] = useState('development');
  const [branch, setBranch] = useState('main');
  const [description, setDescription] = useState('');
  const [buildCommand, setBuildCommand] = useState('npm run build');
  const [deployCommand, setDeployCommand] = useState('npm run deploy');
  const [isLoading, setIsLoading] = useState(false);
  
  // Mock project data
  const project = {
    id: id || '1',
    name: 'E-commerce Platform',
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate(`/projects/${id}`);
    }, 2000);
  };
  
  const handleCancel = () => {
    navigate(`/projects/${id}`);
  };
  
  return (
    <Layout isAuthenticated={true}>
      <PageContainer>
        <PageHeader>
          <PageTitle>New Deployment</PageTitle>
          <PageDescription>Deploy a new version of {project.name}</PageDescription>
        </PageHeader>
        
        <form onSubmit={handleSubmit}>
          <Card>
            <FormSection>
              <SectionTitle>Deployment Information</SectionTitle>
              <FormGrid>
                <FormRow>
                  <Input
                    label="Version"
                    placeholder="e.g. v1.2.0"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    required
                  />
                </FormRow>
                <FormRow>
                  <Input
                    label="Branch"
                    placeholder="e.g. main"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    required
                  />
                </FormRow>
              </FormGrid>
              <FormRow>
                <Input
                  label="Description"
                  placeholder="Brief description of this deployment"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  multiline
                  rows={3}
                />
              </FormRow>
            </FormSection>
            
            <FormSection>
              <SectionTitle>Environment</SectionTitle>
              <RadioGroup>
                <RadioOption $isSelected={environment === 'development'}>
                  <input
                    type="radio"
                    name="environment"
                    value="development"
                    checked={environment === 'development'}
                    onChange={() => setEnvironment('development')}
                  />
                  <div>
                    <div>Development</div>
                    <EnvironmentBadge $environment="development">DEV</EnvironmentBadge>
                  </div>
                </RadioOption>
                <RadioOption $isSelected={environment === 'staging'}>
                  <input
                    type="radio"
                    name="environment"
                    value="staging"
                    checked={environment === 'staging'}
                    onChange={() => setEnvironment('staging')}
                  />
                  <div>
                    <div>Staging</div>
                    <EnvironmentBadge $environment="staging">STAGE</EnvironmentBadge>
                  </div>
                </RadioOption>
                <RadioOption $isSelected={environment === 'production'}>
                  <input
                    type="radio"
                    name="environment"
                    value="production"
                    checked={environment === 'production'}
                    onChange={() => setEnvironment('production')}
                  />
                  <div>
                    <div>Production</div>
                    <EnvironmentBadge $environment="production">PROD</EnvironmentBadge>
                  </div>
                </RadioOption>
              </RadioGroup>
            </FormSection>
            
            <FormSection>
              <SectionTitle>Build & Deploy Commands</SectionTitle>
              <FormRow>
                <Input
                  label="Build Command"
                  placeholder="e.g. npm run build"
                  value={buildCommand}
                  onChange={(e) => setBuildCommand(e.target.value)}
                  required
                />
              </FormRow>
              <FormRow>
                <Input
                  label="Deploy Command"
                  placeholder="e.g. npm run deploy"
                  value={deployCommand}
                  onChange={(e) => setDeployCommand(e.target.value)}
                  required
                />
              </FormRow>
            </FormSection>
            
            <FormActions>
              <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isLoading}>
                Start Deployment
              </Button>
            </FormActions>
          </Card>
        </form>
      </PageContainer>
    </Layout>
  );
};

export default NewDeployment;