import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[3]};
`;

const CheckboxOption = styled.label`
  display: flex;
  align-items: center;
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.gray[700]};
  
  input {
    margin-right: ${theme.space[3]};
  }
`;

const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${theme.space[3]};
  margin-top: ${theme.space[6]};
`;

const NewProject: React.FC = () => {
  const navigate = useNavigate();
  
  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [repositoryUrl, setRepositoryUrl] = useState('');
  const [projectType, setProjectType] = useState('web');
  const [environments, setEnvironments] = useState<string[]>(['development']);
  const [isLoading, setIsLoading] = useState(false);
  
  const handleEnvironmentChange = (env: string) => {
    if (environments.includes(env)) {
      setEnvironments(environments.filter(e => e !== env));
    } else {
      setEnvironments([...environments, env]);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 2000);
  };
  
  const handleCancel = () => {
    navigate('/dashboard');
  };
  
  return (
    <Layout isAuthenticated={true}>
      <PageContainer>
        <PageHeader>
          <PageTitle>Create New Project</PageTitle>
          <PageDescription>Set up a new project to deploy and manage</PageDescription>
        </PageHeader>
        
        <form onSubmit={handleSubmit}>
          <Card>
            <FormSection>
              <SectionTitle>Project Information</SectionTitle>
              <FormRow>
                <Input
                  label="Project Name"
                  placeholder="e.g. E-commerce Platform"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </FormRow>
              <FormRow>
                <Input
                  label="Description"
                  placeholder="Brief description of your project"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  multiline
                  rows={3}
                />
              </FormRow>
              <FormRow>
                <Input
                  label="Repository URL"
                  placeholder="e.g. https://github.com/username/repository"
                  value={repositoryUrl}
                  onChange={(e) => setRepositoryUrl(e.target.value)}
                  required
                />
              </FormRow>
            </FormSection>
            
            <FormSection>
              <SectionTitle>Project Type</SectionTitle>
              <RadioGroup>
                <RadioOption $isSelected={projectType === 'web'}>
                  <input
                    type="radio"
                    name="projectType"
                    value="web"
                    checked={projectType === 'web'}
                    onChange={() => setProjectType('web')}
                  />
                  <div>
                    <div>Web Application</div>
                  </div>
                </RadioOption>
                <RadioOption $isSelected={projectType === 'api'}>
                  <input
                    type="radio"
                    name="projectType"
                    value="api"
                    checked={projectType === 'api'}
                    onChange={() => setProjectType('api')}
                  />
                  <div>
                    <div>API / Backend</div>
                  </div>
                </RadioOption>
                <RadioOption $isSelected={projectType === 'static'}>
                  <input
                    type="radio"
                    name="projectType"
                    value="static"
                    checked={projectType === 'static'}
                    onChange={() => setProjectType('static')}
                  />
                  <div>
                    <div>Static Website</div>
                  </div>
                </RadioOption>
              </RadioGroup>
            </FormSection>
            
            <FormSection>
              <SectionTitle>Environments</SectionTitle>
              <CheckboxGroup>
                <CheckboxOption>
                  <input
                    type="checkbox"
                    checked={environments.includes('development')}
                    onChange={() => handleEnvironmentChange('development')}
                  />
                  Development
                </CheckboxOption>
                <CheckboxOption>
                  <input
                    type="checkbox"
                    checked={environments.includes('staging')}
                    onChange={() => handleEnvironmentChange('staging')}
                  />
                  Staging
                </CheckboxOption>
                <CheckboxOption>
                  <input
                    type="checkbox"
                    checked={environments.includes('production')}
                    onChange={() => handleEnvironmentChange('production')}
                  />
                  Production
                </CheckboxOption>
              </CheckboxGroup>
            </FormSection>
            
            <FormActions>
              <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isLoading}>
                Create Project
              </Button>
            </FormActions>
          </Card>
        </form>
      </PageContainer>
    </Layout>
  );
};

export default NewProject;