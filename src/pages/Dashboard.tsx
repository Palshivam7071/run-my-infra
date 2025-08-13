import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


// --- New Component Import ---
import Sidebar from '../components/Sidebar'; // Assuming Sidebar.tsx is in src/components/

// --- ICONS (only what's needed for this page) ---
import {
  FiPlus, FiBell, FiSun, FiCheckCircle, FiGitBranch, FiExternalLink, FiClock, FiActivity
} from 'react-icons/fi';
import { IoCubeOutline } from 'react-icons/io5';
import { RiCoinsLine } from 'react-icons/ri';

// --- GLOBAL STYLES & THEME (This section remains the same) ---

const GlobalStyle = createGlobalStyle`
  /* Using a font that is very close to the one in the image */
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  body {
    margin: 0;
    font-family: 'Inter', sans-serif;
    background-color: #F9FAFB;
    color: #111827;
  }
  
  * {
    box-sizing: border-box;
  }
`;

const theme = {
  colors: {
    primary: '#3B82F6', primaryText: '#4338CA', primaryLight: '#EBF0FF',
    white: '#FFFFFF', gray50: '#F9FAFB', gray100: '#F3F4F6',
    gray200: '#E5E7EB', gray400: '#9CA3AF', gray500: '#6B7280',
    gray900: '#111827', green: '#10B981', greenLight: '#D1FAE5',
    yellow: '#F59E0B', yellowLight: '#FEF3C7', red: '#EF4444', redLight: '#FEE2E2',
  },
  spacing: {
    '1': '4px', '2': '8px', '3': '12px', '4': '16px', '5': '20px', '6': '24px',
    '7': '28px', '8': '32px', '10': '40px', '12': '48px',
  },
  radii: { md: '6px', lg: '8px', xl: '12px', full: '9999px' },
  fontWeights: { regular: 400, medium: 500, semibold: 600, bold: 700 }
};

// --- MOCK DATA (Remains the same) ---
const deploymentsData = [
  { project: 'my-web-app', branch: 'main', status: 'Success', url: 'https://example.com', time: '2 hours ago' },
  { project: 'api-server', branch: 'develop', status: 'Building', url: null, time: '5 minutes ago' },
  { project: 'landing-page', branch: 'main', status: 'Failed', url: null, time: '1 day ago' },
  { project: 'my-web-app', branch: 'main', status: 'Success', url: 'https://example.com', time: '2 hours ago' },
  { project: 'api-server', branch: 'develop', status: 'Building', url: null, time: '5 minutes ago' },
  { project: 'landing-page', branch: 'main', status: 'Failed', url: null, time: '1 day ago' },
];

// --- STYLED COMPONENTS ---

// Main Layout
const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
`;

// --- The Sidebar-related styled components have been REMOVED from this file ---

// --- Main Content Components (This section remains the same) ---
const MainContent = styled.main`
  flex: 1;
  padding: ${theme.spacing[6]} ${theme.spacing[10]};
  background-color: ${theme.colors.gray50};
`;
// ... (Keep Header, HeaderTitle, HeaderActions, IconGroup, ProfileIcon, WelcomeSection, AddNewProjectButton) ...
// ... (Keep StatsGrid, Card, and all its variations: GitHubCard, CreditsCard, PlanCard, AddProjectCard) ...
// ... (Keep DeploymentsSection, DeploymentsHeader, DeploymentTable, TableHeader, TableRow, StatusPill, ViewLink) ...

// Copy all the Main Content styled components from your original file here
const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing[8]};
`;

const HeaderTitle = styled.h1`
  font-size: 24px;
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray900};
  margin: 0;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};
`;

const IconGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};
  
  svg {
    font-size: 20px;
    color: ${theme.colors.gray500};
    cursor: pointer;
  }
`;

const ProfileIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: ${theme.colors.gray900};
  cursor: pointer;
`;

const WelcomeSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing[8]};
  
  .text-content h2 {
    font-size: 30px;
    font-weight: ${theme.fontWeights.bold};
    margin: 0 0 ${theme.spacing[1]} 0;
  }
  
  .text-content p {
    font-size: 16px;
    color: ${theme.colors.gray500};
    margin: 0;
  }
`;

const AddNewProjectButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.radii.lg};
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  font-size: 14px;
  font-weight: ${theme.fontWeights.medium};
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #2563EB;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing[6]};
  margin-bottom: ${theme.spacing[10]};

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  padding: ${theme.spacing[6]};
  display: flex;
  flex-direction: column;
`;

const GitHubCard = styled(Card)`
  .header { display: flex; justify-content: space-between; align-items: flex-start; }
  .icon { color: ${theme.colors.green}; }
  .status {
    background-color: ${theme.colors.greenLight}; color: ${theme.colors.green};
    padding: 2px 10px; border-radius: ${theme.radii.full};
    font-size: 12px; font-weight: ${theme.fontWeights.medium};
  }
  .content { margin-top: ${theme.spacing[4]}; }
  .title { font-weight: ${theme.fontWeights.medium}; margin: 0 0 4px 0; }
  .email { font-size: 14px; color: ${theme.colors.gray500}; margin: 0; }
`;

const CreditsCard = styled(Card)`
  .icon { font-size: 24px; color: ${theme.colors.yellow}; margin-bottom: ${theme.spacing[4]}; }
  .value { font-size: 36px; font-weight: ${theme.fontWeights.bold}; }
  .label { font-weight: ${theme.fontWeights.medium}; margin-bottom: ${theme.spacing[1]}; }
  .buy-link {
    color: ${theme.colors.primary}; font-size: 14px;
    font-weight: ${theme.fontWeights.medium}; text-decoration: none;
    margin-top: ${theme.spacing[2]}; display: inline-block;
  }
`;

const PlanCard = styled(Card)`
  .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: ${theme.spacing[4]}; }
  .icon { font-size: 24px; color: ${theme.colors.primary}; }
  .plan-badge {
    background-color: ${theme.colors.primaryLight}; color: ${theme.colors.primaryText};
    padding: 2px 10px; border-radius: ${theme.radii.full};
    font-size: 12px; font-weight: ${theme.fontWeights.medium};
  }
  .label { font-weight: ${theme.fontWeights.medium}; }
  .date { font-size: 14px; color: ${theme.colors.gray500}; }
`;

const AddProjectCard = styled(Card)`
  align-items: flex-start; justify-content: flex-start; gap: ${theme.spacing[2]};
  border-style: dashed; cursor: pointer; transition: border-color 0.2s, color 0.2s;
  background-color: ${theme.colors.gray50};
  &:hover { border-color: ${theme.colors.primary}; color: ${theme.colors.primary}; }
  .icon { font-size: 24px; margin-top: 1.2rem; }
  .label { font-weight: ${theme.fontWeights.semibold}; margin-top: ${theme.spacing[4]}; color: ${theme.colors.gray900}; }
  .sublabel { font-size: 14px; color: ${theme.colors.gray500}; }
`;

const DeploymentsSection = styled.div`
  background-color: ${theme.colors.white}; border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl}; padding: ${theme.spacing[6]};
`;

const DeploymentsHeader = styled.div`
  display: flex; justify-content: space-between; align-items: center; margin-bottom: ${theme.spacing[4]};
  .title-group { display: flex; align-items: center; gap: ${theme.spacing[3]}; }
  h3 { font-size: 20px; font-weight: ${theme.fontWeights.semibold}; margin: 0; }
  .view-all-btn {
    display: flex; align-items: center; gap: ${theme.spacing[2]};
    background: ${theme.colors.white}; border: 1px solid ${theme.colors.gray200};
    padding: ${theme.spacing[2]} ${theme.spacing[3]}; border-radius: ${theme.radii.lg};
    font-weight: ${theme.fontWeights.medium}; font-size: 14px; cursor: pointer;
    &:hover { background-color: ${theme.colors.gray50}; }
  }
`;

const DeploymentTable = styled.div`
  display: grid; grid-template-columns: 2fr 1.5fr 1fr 1fr 1.5fr;
  width: 100%; gap: ${theme.spacing[4]};
`;

const TableHeader = styled(DeploymentTable)`
  padding: ${theme.spacing[3]} ${theme.spacing[4]}; color: ${theme.colors.gray500};
  font-size: 12px; font-weight: ${theme.fontWeights.medium}; text-transform: uppercase;
  letter-spacing: 0.05em; border-bottom: 1px solid ${theme.colors.gray200};
`;

const TableRow = styled(DeploymentTable)`
  padding: ${theme.spacing[4]}; align-items: center;
  border-bottom: 1px solid ${theme.colors.gray200}; font-size: 14px; color: ${theme.colors.gray900};
  &:last-child { border-bottom: none; }
  .branch, .time { display: flex; align-items: center; gap: ${theme.spacing[2]}; color: ${theme.colors.gray500}; }
`;

const StatusPill = styled.span<{ status: string }>`
  display: inline-flex; align-items: center; padding: 4px 10px;
  border-radius: ${theme.radii.full}; font-size: 12px; font-weight: ${theme.fontWeights.medium};
  &::before {
    content: ''; display: inline-block; width: 6px; height: 6px;
    border-radius: 50%; margin-right: 6px;
  }
  ${({ status }) => {
    if (status === 'Success') return `
      background-color: ${theme.colors.greenLight}; color: ${theme.colors.green};
      &::before { background-color: ${theme.colors.green}; }
    `;
    if (status === 'Building') return `
      background-color: ${theme.colors.yellowLight}; color: ${theme.colors.yellow};
      &::before { background-color: ${theme.colors.yellow}; }
    `;
    if (status === 'Failed') return `
      background-color: ${theme.colors.redLight}; color: ${theme.colors.red};
      &::before { background-color: ${theme.colors.red}; }
    `;
  }}
`;

const ViewLink = styled.a`
  color: ${theme.colors.primary}; font-weight: ${theme.fontWeights.medium};
  text-decoration: none; display: flex; align-items: center;
  gap: 0.5rem;
  &:hover { text-decoration: underline; }
`;


// --- The Main Component (Updated) ---
const DashboardPage: React.FC = () => {
   const navigate = useNavigate();

  // 3. Create a handler function to navigate
  const handleAddNewProject = () => {
    navigate('/deploy/new');
  };
  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Sidebar />

        <MainContent>
          <Header>
            <HeaderTitle>Dashboard</HeaderTitle>
            <HeaderActions>
              <IconGroup><FiBell /><ProfileIcon /><FiSun /></IconGroup>
            </HeaderActions>
          </Header>

          <WelcomeSection>
            <div className="text-content">
              <h2>Welcome back! 👋</h2>
              <p>Here's what's happening with your deployments today.</p>
            </div>
            <AddNewProjectButton onClick={handleAddNewProject}>
              <FiPlus size={16} /> Add New Project
            </AddNewProjectButton>
          </WelcomeSection>

          <StatsGrid>
            <GitHubCard>
              <div className="header">
                <FiCheckCircle size={24} className="icon" />
                <span className="status">Connected</span>
              </div>
              <div className="content">
                <h3 className="title">GitHub Status</h3>
                <p className="email">john.doe@example.com</p>
              </div>
            </GitHubCard>

            <CreditsCard>
              <RiCoinsLine className="icon" />
              <div className="value">42</div>
              <p className="label">Credits Left</p>
              <a href="#" className="buy-link">Buy more</a>
            </CreditsCard>

            <PlanCard>
              <div className="header">
                <IoCubeOutline className="icon" />
                <span className="plan-badge">Pro</span>
              </div>
              <div>
                <p className="label">Current Plan</p>
                <p className="date">Valid till Aug 21, 2024</p>
              </div>
            </PlanCard>

            <AddProjectCard onClick={handleAddNewProject}>
                <FiPlus className="icon"/>
                <h3 className="label">Add New Project</h3>
                <p className="sublabel">Deploy from GitHub</p>
            </AddProjectCard>
          </StatsGrid>
          
          <DeploymentsSection>
            <DeploymentsHeader>
              <div className="title-group">
                <FiActivity />
                <h3>Recent Deployments</h3>
              </div>
              {/* This button can be a Link from react-router-dom */}
              <Link to="/deployments" className="view-all-btn">
                View All <FiExternalLink />
              </Link>
            </DeploymentsHeader>
            <div>
              <TableHeader>
                <div>Project</div>
                <div>Branch</div>
                <div>Status</div>
                <div>URL</div>
                <div>Time</div>
              </TableHeader>
              {deploymentsData.map((dep, index) => (
                <TableRow key={index}>
                  <div>{dep.project}</div>
                  <div className="branch"><FiGitBranch /> {dep.branch}</div>
                  <div><StatusPill status={dep.status}>{dep.status}</StatusPill></div>
                  <div>
                    {dep.url ? (
                      <ViewLink href={dep.url} target="_blank" rel="noopener noreferrer">
                        View <FiExternalLink size={12}/>
                      </ViewLink>
                    ) : '—'}
                  </div>
                  <div className="time"><FiClock /> {dep.time}</div>
                </TableRow>
              ))}
            </div>
          </DeploymentsSection>
        </MainContent>
      </PageWrapper>
    </>
  );
};

export default DashboardPage;