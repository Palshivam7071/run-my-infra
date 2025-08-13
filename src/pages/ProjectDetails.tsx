import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../styles/theme';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Layout from '../components/layout/Layout';

interface Deployment {
  id: string;
  version: string;
  environment: 'development' | 'staging' | 'production';
  status: 'success' | 'failed' | 'in-progress';
  timestamp: string;
  duration: string;
  triggeredBy: string;
}

const ProjectDetailsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.space[8]} ${theme.space[4]};
`;

const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${theme.space[6]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    gap: ${theme.space[4]};
  }
`;

const ProjectHeaderLeft = styled.div`
  flex: 1;
`;

const ProjectTitle = styled.h1`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  margin: 0 0 ${theme.space[2]} 0;
  display: flex;
  align-items: center;
  gap: ${theme.space[3]};
`;

const ProjectDescription = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.gray[500]};
  margin: 0;
`;

const ProjectStatus = styled.span<{ $status: 'active' | 'inactive' | 'maintenance' }>`
  display: inline-flex;
  align-items: center;
  padding: ${theme.space[1]} ${theme.space[3]};
  border-radius: ${theme.radii.full};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  margin-left: ${theme.space[3]};
  
  ${({ $status }) => {
    switch ($status) {
      case 'active':
        return `
          background-color: rgba(16, 185, 129, 0.1);
          color: ${theme.colors.success};
        `;
      case 'inactive':
        return `
          background-color: rgba(239, 68, 68, 0.1);
          color: ${theme.colors.error};
        `;
      case 'maintenance':
        return `
          background-color: rgba(245, 158, 11, 0.1);
          color: ${theme.colors.warning};
        `;
      default:
        return '';
    }
  }}
  
  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: ${theme.space[2]};
    
    ${({ $status }) => {
      switch ($status) {
        case 'active':
          return `background-color: ${theme.colors.success};`;
        case 'inactive':
          return `background-color: ${theme.colors.error};`;
        case 'maintenance':
          return `background-color: ${theme.colors.warning};`;
        default:
          return '';
      }
    }}
  }
`;

const ProjectActions = styled.div`
  display: flex;
  gap: ${theme.space[3]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
  }
`;

const TabsContainer = styled.div`
  margin-bottom: ${theme.space[6]};
  border-bottom: 1px solid ${theme.colors.gray[200]};
`;

const TabsList = styled.div`
  display: flex;
  gap: ${theme.space[6]};
  overflow-x: auto;
  padding-bottom: ${theme.space[2]};
  
  &::-webkit-scrollbar {
    height: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${theme.colors.gray[100]};
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.gray[300]};
    border-radius: ${theme.radii.full};
  }
`;

const Tab = styled.button<{ $isActive: boolean }>`
  background: none;
  border: none;
  padding: ${theme.space[3]} ${theme.space[1]};
  font-size: ${theme.fontSizes.md};
  font-weight: ${({ $isActive }) => $isActive ? theme.fontWeights.semibold : theme.fontWeights.medium};
  color: ${({ $isActive }) => $isActive ? theme.colors.primary : theme.colors.gray[600]};
  cursor: pointer;
  position: relative;
  white-space: nowrap;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    right: 0;
    height: 2px;
    background-color: ${({ $isActive }) => $isActive ? theme.colors.primary : 'transparent'};
    border-radius: ${theme.radii.full};
  }
  
  &:hover {
    color: ${theme.colors.primary};
  }
`;

const SectionTitle = styled.h2`
  font-size: ${theme.fontSizes['2xl']};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[900]};
  margin: ${theme.space[6]} 0 ${theme.space[4]} 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.space[4]};
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled(Card)`
  padding: ${theme.space[4]};
`;

const StatValue = styled.div`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.space[2]};
`;

const StatLabel = styled.div`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[500]};
`;

const DeploymentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[4]};
`;

const DeploymentItem = styled.div`
  display: flex;
  align-items: center;
  padding: ${theme.space[4]};
  border: 1px solid ${theme.colors.gray[200]};
  border-radius: ${theme.radii.lg};
  background-color: ${theme.colors.white};
  
  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.space[4]};
  }
`;

const DeploymentInfo = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: ${theme.space[4]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
    flex-wrap: wrap;
  }
`;

const DeploymentStatus = styled.div<{ $status: 'success' | 'failed' | 'in-progress' }>`
  width: 40px;
  height: 40px;
  border-radius: ${theme.radii.full};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.fontSizes.lg};
  
  ${({ $status }) => {
    switch ($status) {
      case 'success':
        return `
          background-color: rgba(16, 185, 129, 0.1);
          color: ${theme.colors.success};
        `;
      case 'failed':
        return `
          background-color: rgba(239, 68, 68, 0.1);
          color: ${theme.colors.error};
        `;
      case 'in-progress':
        return `
          background-color: rgba(59, 130, 246, 0.1);
          color: ${theme.colors.primary};
        `;
      default:
        return '';
    }
  }}
`;

const DeploymentDetails = styled.div`
  flex: 1;
`;

const DeploymentVersion = styled.div`
  font-size: ${theme.fontSizes.md};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.space[1]};
`;

const DeploymentMeta = styled.div`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[500]};
  display: flex;
  gap: ${theme.space[3]};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.space[1]};
  }
`;

const DeploymentEnvironment = styled.span<{ $environment: 'development' | 'staging' | 'production' }>`
  display: inline-flex;
  align-items: center;
  padding: ${theme.space[1]} ${theme.space[2]};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.medium};
  text-transform: uppercase;
  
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

const DeploymentActions = styled.div`
  display: flex;
  gap: ${theme.space[2]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
    justify-content: flex-end;
  }
`;

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock project data
  const project = {
    id: id || '1',
    name: 'E-commerce Platform',
    description: 'A scalable e-commerce platform with microservices architecture',
    status: 'active' as 'active' | 'inactive' | 'maintenance',
    deployments: 12,
    environments: 3,
    services: 8,
    lastUpdated: '2023-07-15',
  };
  
  // Mock deployment data
  const deployments: Deployment[] = [
    {
      id: '1',
      version: 'v1.2.5',
      environment: 'production',
      status: 'success',
      timestamp: '2023-07-15 14:30',
      duration: '3m 45s',
      triggeredBy: 'John Doe',
    },
    {
      id: '2',
      version: 'v1.2.4',
      environment: 'staging',
      status: 'success',
      timestamp: '2023-07-14 10:15',
      duration: '2m 30s',
      triggeredBy: 'Jane Smith',
    },
    {
      id: '3',
      version: 'v1.2.3',
      environment: 'development',
      status: 'failed',
      timestamp: '2023-07-13 16:45',
      duration: '1m 20s',
      triggeredBy: 'John Doe',
    },
    {
      id: '4',
      version: 'v1.2.2',
      environment: 'production',
      status: 'success',
      timestamp: '2023-07-10 09:30',
      duration: '3m 10s',
      triggeredBy: 'Jane Smith',
    },
    {
      id: '5',
      version: 'v1.2.1',
      environment: 'staging',
      status: 'in-progress',
      timestamp: '2023-07-09 11:20',
      duration: '2m 15s',
      triggeredBy: 'John Doe',
    },
  ];
  
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = '/';
  };
  
  const getStatusIcon = (status: 'success' | 'failed' | 'in-progress') => {
    switch (status) {
      case 'success':
        return <i className="fas fa-check"></i>;
      case 'failed':
        return <i className="fas fa-times"></i>;
      case 'in-progress':
        return <i className="fas fa-spinner fa-spin"></i>;
      default:
        return null;
    }
  };
  
  return (
    <Layout isAuthenticated={true} onLogout={handleLogout}>
      <ProjectDetailsContainer>
        <ProjectHeader>
          <ProjectHeaderLeft>
            <ProjectTitle>
              {project.name}
              <ProjectStatus $status={project.status}>
                {project.status === 'active' ? 'Active' : project.status === 'inactive' ? 'Inactive' : 'Maintenance'}
              </ProjectStatus>
            </ProjectTitle>
            <ProjectDescription>{project.description}</ProjectDescription>
          </ProjectHeaderLeft>
          
          <ProjectActions>
            <Button variant="outline" leftIcon={<i className="fas fa-cog"></i>}>
              Settings
            </Button>
            <Button 
              leftIcon={<i className="fas fa-rocket"></i>}
              onClick={() => navigate(`/projects/${project.id}/deploy`)}
            >
              Deploy
            </Button>
          </ProjectActions>
        </ProjectHeader>
        
        <TabsContainer>
          <TabsList>
            <Tab 
              $isActive={activeTab === 'overview'} 
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </Tab>
            <Tab 
              $isActive={activeTab === 'deployments'} 
              onClick={() => setActiveTab('deployments')}
            >
              Deployments
            </Tab>
            <Tab 
              $isActive={activeTab === 'services'} 
              onClick={() => setActiveTab('services')}
            >
              Services
            </Tab>
            <Tab 
              $isActive={activeTab === 'environments'} 
              onClick={() => setActiveTab('environments')}
            >
              Environments
            </Tab>
            <Tab 
              $isActive={activeTab === 'logs'} 
              onClick={() => setActiveTab('logs')}
            >
              Logs
            </Tab>
            <Tab 
              $isActive={activeTab === 'metrics'} 
              onClick={() => setActiveTab('metrics')}
            >
              Metrics
            </Tab>
          </TabsList>
        </TabsContainer>
        
        {activeTab === 'overview' && (
          <>
            <SectionTitle>Project Statistics</SectionTitle>
            <StatsGrid>
              <StatCard>
                <StatValue>{project.deployments}</StatValue>
                <StatLabel>Total Deployments</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>{project.environments}</StatValue>
                <StatLabel>Environments</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>{project.services}</StatValue>
                <StatLabel>Services</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>{project.lastUpdated}</StatValue>
                <StatLabel>Last Updated</StatLabel>
              </StatCard>
            </StatsGrid>
            
            <SectionTitle>Recent Deployments</SectionTitle>
            <DeploymentsList>
              {deployments.slice(0, 3).map((deployment) => (
                <DeploymentItem key={deployment.id}>
                  <DeploymentInfo>
                    <DeploymentStatus $status={deployment.status}>
                      {getStatusIcon(deployment.status)}
                    </DeploymentStatus>
                    <DeploymentDetails>
                      <DeploymentVersion>{deployment.version}</DeploymentVersion>
                      <DeploymentMeta>
                        <span>Deployed on {deployment.timestamp}</span>
                        <span>Duration: {deployment.duration}</span>
                        <span>By: {deployment.triggeredBy}</span>
                      </DeploymentMeta>
                    </DeploymentDetails>
                    <DeploymentEnvironment $environment={deployment.environment}>
                      {deployment.environment}
                    </DeploymentEnvironment>
                  </DeploymentInfo>
                  <DeploymentActions>
                    <Button variant="outline" size="sm">
                      View Logs
                    </Button>
                    <Button variant="outline" size="sm">
                      Rollback
                    </Button>
                  </DeploymentActions>
                </DeploymentItem>
              ))}
            </DeploymentsList>
            <div style={{ textAlign: 'center', marginTop: theme.space[4] }}>
              <Button variant="outline" onClick={() => setActiveTab('deployments')}>
                View All Deployments
              </Button>
            </div>
          </>
        )}
        
        {activeTab === 'deployments' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.space[4] }}>
              <SectionTitle style={{ margin: 0 }}>Deployments</SectionTitle>
              <Button 
                leftIcon={<i className="fas fa-rocket"></i>}
                onClick={() => navigate(`/projects/${project.id}/deploy`)}
              >
                New Deployment
              </Button>
            </div>
            <DeploymentsList>
              {deployments.map((deployment) => (
                <DeploymentItem key={deployment.id}>
                  <DeploymentInfo>
                    <DeploymentStatus $status={deployment.status}>
                      {getStatusIcon(deployment.status)}
                    </DeploymentStatus>
                    <DeploymentDetails>
                      <DeploymentVersion>{deployment.version}</DeploymentVersion>
                      <DeploymentMeta>
                        <span>Deployed on {deployment.timestamp}</span>
                        <span>Duration: {deployment.duration}</span>
                        <span>By: {deployment.triggeredBy}</span>
                      </DeploymentMeta>
                    </DeploymentDetails>
                    <DeploymentEnvironment $environment={deployment.environment}>
                      {deployment.environment}
                    </DeploymentEnvironment>
                  </DeploymentInfo>
                  <DeploymentActions>
                    <Button variant="outline" size="sm">
                      View Logs
                    </Button>
                    <Button variant="outline" size="sm">
                      Rollback
                    </Button>
                  </DeploymentActions>
                </DeploymentItem>
              ))}
            </DeploymentsList>
          </>
        )}
        
        {(activeTab === 'services' || activeTab === 'environments' || activeTab === 'logs' || activeTab === 'metrics') && (
          <div style={{ textAlign: 'center', padding: theme.space[12] }}>
            <h3>Coming Soon</h3>
            <p>This feature is currently under development.</p>
          </div>
        )}
      </ProjectDetailsContainer>
    </Layout>
  );
};

export default ProjectDetails;