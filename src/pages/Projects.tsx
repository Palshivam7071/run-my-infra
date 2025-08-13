import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../styles/theme';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Layout from '../components/layout/Layout';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'maintenance';
  deployments: number;
  lastUpdated: string;
}

const ProjectsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.space[8]} ${theme.space[4]};
`;

const ProjectsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.space[6]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.space[4]};
  }
`;

const ProjectsTitle = styled.h1`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  margin: 0;
`;

const ProjectsActions = styled.div`
  display: flex;
  gap: ${theme.space[4]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
  }
`;

const SearchInput = styled(Input)`
  min-width: 300px;
  
  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
  }
`;

const ViewToggle = styled.div`
  display: flex;
  border: 1px solid ${theme.colors.gray[300]};
  border-radius: ${theme.radii.md};
  overflow: hidden;
`;

const ViewToggleButton = styled.button<{ $isActive: boolean }>`
  padding: ${theme.space[2]} ${theme.space[3]};
  background-color: ${({ $isActive }) => $isActive ? theme.colors.primary : theme.colors.white};
  color: ${({ $isActive }) => $isActive ? theme.colors.white : theme.colors.gray[700]};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;
  
  &:hover {
    background-color: ${({ $isActive }) => $isActive ? theme.colors.primary : theme.colors.gray[100]};
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: ${theme.space[6]};
  margin-top: ${theme.space[6]};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const ProjectsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[4]};
  margin-top: ${theme.space[6]};
`;

const ProjectCard = styled(Card)`
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: ${theme.shadows.lg};
  }
`;

const ProjectListItem = styled(Card)`
  display: flex;
  align-items: center;
  padding: ${theme.space[4]};
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
  
  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const ProjectInfo = styled.div`
  flex: 1;
`;

const ProjectName = styled.h3`
  font-size: ${theme.fontSizes.xl};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[900]};
  margin: 0 0 ${theme.space[2]} 0;
`;

const ProjectDescription = styled.p`
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.gray[500]};
  margin: 0;
`;

const ProjectMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.space[6]};
  margin-top: ${theme.space[4]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
    justify-content: space-between;
  }
`;

const ProjectMetaItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProjectMetaLabel = styled.span`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[500]};
`;

const ProjectMetaValue = styled.span`
  font-size: ${theme.fontSizes.md};
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.gray[900]};
`;

const ProjectStatus = styled.span<{ status: 'active' | 'inactive' | 'maintenance' }>`
  display: inline-flex;
  align-items: center;
  padding: ${theme.space[1]} ${theme.space[3]};
  border-radius: ${theme.radii.full};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  
  ${({ status }) => {
    switch (status) {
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
    
    ${({ status }) => {
      switch (status) {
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
  gap: ${theme.space[2]};
  
  @media (max-width: ${theme.breakpoints.md}) {
    margin-top: ${theme.space[4]};
    width: 100%;
    justify-content: flex-end;
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: ${theme.space[12]} ${theme.space[4]};
  background-color: ${theme.colors.gray[50]};
  border-radius: ${theme.radii.lg};
  margin-top: ${theme.space[6]};
`;

const EmptyStateIcon = styled.div`
  font-size: 4rem;
  color: ${theme.colors.gray[300]};
  margin-bottom: ${theme.space[4]};
`;

const EmptyStateTitle = styled.h3`
  font-size: ${theme.fontSizes.xl};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.space[2]};
`;

const EmptyStateDescription = styled.p`
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.gray[500]};
  max-width: 500px;
  margin-bottom: ${theme.space[6]};
`;

const Projects: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data for projects
  const mockProjects: Project[] = [
    {
      id: '1',
      name: 'E-commerce Platform',
      description: 'A scalable e-commerce platform with microservices architecture',
      status: 'active',
      deployments: 12,
      lastUpdated: '2023-07-15',
    },
    {
      id: '2',
      name: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard for monitoring business metrics',
      status: 'maintenance',
      deployments: 8,
      lastUpdated: '2023-06-28',
    },
    {
      id: '3',
      name: 'Mobile Backend API',
      description: 'RESTful API services for mobile applications',
      status: 'active',
      deployments: 15,
      lastUpdated: '2023-07-20',
    },
    {
      id: '4',
      name: 'Legacy CRM System',
      description: 'Customer relationship management system for sales team',
      status: 'inactive',
      deployments: 3,
      lastUpdated: '2023-05-10',
    },
    {
      id: '5',
      name: 'Content Management System',
      description: 'Headless CMS for managing digital content across platforms',
      status: 'active',
      deployments: 7,
      lastUpdated: '2023-07-05',
    },
  ];
  
  const filteredProjects = mockProjects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = '/';
  };
  
  return (
    <Layout isAuthenticated={true} onLogout={handleLogout}>
      <ProjectsContainer>
        <ProjectsHeader>
          <ProjectsTitle>Projects</ProjectsTitle>
          <ProjectsActions>
            <SearchInput
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<i className="fas fa-search"></i>}
            />
            <ViewToggle>
              <ViewToggleButton
                $isActive={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                <i className="fas fa-th-large"></i>
              </ViewToggleButton>
              <ViewToggleButton
                $isActive={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                <i className="fas fa-list"></i>
              </ViewToggleButton>
            </ViewToggle>
            <Button leftIcon={<i className="fas fa-plus"></i>}>
              New Project
            </Button>
          </ProjectsActions>
        </ProjectsHeader>
        
        {filteredProjects.length === 0 ? (
          <EmptyState>
            <EmptyStateIcon>
              <i className="fas fa-project-diagram"></i>
            </EmptyStateIcon>
            <EmptyStateTitle>No projects found</EmptyStateTitle>
            <EmptyStateDescription>
              {searchQuery
                ? `No projects matching "${searchQuery}" were found. Try a different search term or clear the search.`
                : 'You haven\'t created any projects yet. Get started by creating your first project.'}
            </EmptyStateDescription>
            {!searchQuery && (
              <Button leftIcon={<i className="fas fa-plus"></i>}>
                Create Your First Project
              </Button>
            )}
          </EmptyState>
        ) : viewMode === 'grid' ? (
          <ProjectsGrid>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id}>
                <ProjectStatus status={project.status}>
                  {project.status === 'active' ? 'Active' : project.status === 'inactive' ? 'Inactive' : 'Maintenance'}
                </ProjectStatus>
                <ProjectName>{project.name}</ProjectName>
                <ProjectDescription>{project.description}</ProjectDescription>
                <ProjectMeta>
                  <ProjectMetaItem>
                    <ProjectMetaLabel>Deployments</ProjectMetaLabel>
                    <ProjectMetaValue>{project.deployments}</ProjectMetaValue>
                  </ProjectMetaItem>
                  <ProjectMetaItem>
                    <ProjectMetaLabel>Last Updated</ProjectMetaLabel>
                    <ProjectMetaValue>{project.lastUpdated}</ProjectMetaValue>
                  </ProjectMetaItem>
                </ProjectMeta>
                <ProjectActions>
                  <Button variant="outline" size="sm" as={Link} to={`/projects/${project.id}`}>
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <i className="fas fa-ellipsis-v"></i>
                  </Button>
                </ProjectActions>
              </ProjectCard>
            ))}
          </ProjectsGrid>
        ) : (
          <ProjectsList>
            {filteredProjects.map((project) => (
              <ProjectListItem key={project.id}>
                <ProjectInfo>
                  <ProjectStatus status={project.status}>
                    {project.status === 'active' ? 'Active' : project.status === 'inactive' ? 'Inactive' : 'Maintenance'}
                  </ProjectStatus>
                  <ProjectName>{project.name}</ProjectName>
                  <ProjectDescription>{project.description}</ProjectDescription>
                  <ProjectMeta>
                    <ProjectMetaItem>
                      <ProjectMetaLabel>Deployments</ProjectMetaLabel>
                      <ProjectMetaValue>{project.deployments}</ProjectMetaValue>
                    </ProjectMetaItem>
                    <ProjectMetaItem>
                      <ProjectMetaLabel>Last Updated</ProjectMetaLabel>
                      <ProjectMetaValue>{project.lastUpdated}</ProjectMetaValue>
                    </ProjectMetaItem>
                  </ProjectMeta>
                </ProjectInfo>
                <ProjectActions>
                  <Button variant="outline" size="sm" as={Link} to={`/projects/${project.id}`}>
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <i className="fas fa-ellipsis-v"></i>
                  </Button>
                </ProjectActions>
              </ProjectListItem>
            ))}
          </ProjectsList>
        )}
      </ProjectsContainer>
    </Layout>
  );
};

export default Projects;