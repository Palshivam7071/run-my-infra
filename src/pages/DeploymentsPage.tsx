import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';

// --- Component Imports ---
import Sidebar from '../components/Sidebar';

// --- ICONS ---
import {
  FiActivity, FiBell, FiSun, FiPlus, FiSearch, FiFilter, FiGrid, FiList, FiExternalLink, FiGitBranch, FiClock, FiCheckCircle, FiLoader
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

// --- GLOBAL STYLES & THEME ---
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  body { margin: 0; font-family: 'Inter', sans-serif; background-color: #F9FAFB; color: #111827; }
  * { box-sizing: border-box; }
`;

const theme = {
  colors: {
    primary: '#3B82F6', white: '#FFFFFF', gray50: '#F9FAFB', gray100: '#F3F4F6',
    gray200: '#E5E7EB', gray400: '#9CA3AF', gray500: '#6B7280', gray900: '#111827',
  },
  spacing: {
    '1': '4px', '2': '8px', '3': '12px', '4': '16px', '5': '20px', '6': '24px', '8': '32px', '10': '40px',
  },
  radii: { md: '6px', lg: '8px', xl: '12px', full: '9999px' },
  fontWeights: { regular: 400, medium: 500, semibold: 600, bold: 700 }
};

// --- MOCK DATA ---
const cardDeploymentsData = [
  { id: 1, name: 'ridgecrest-website-fe', status: 'Deploying', branch: 'main', lastUpdate: 'No builds' },
  { id: 2, name: 'ridgecrest-website-fe', status: 'Deployed', branch: 'main', lastUpdate: '15 hours ago' },
  { id: 3, name: 'ridgecrest-website-fe', status: 'Deploying', branch: 'main', lastUpdate: 'No builds' },
  { id: 4, name: 'ridgecrest-website-fe', status: 'Deploying', branch: 'main', lastUpdate: 'No builds' },
];

const listDeploymentsData = [
  { id: 1, project: 'my-web-app', branch: 'main', status: 'Success', url: '#', time: '2 hours ago' },
  { id: 2, project: 'api-server', branch: 'develop', status: 'Building', url: null, time: '5 minutes ago' },
  { id: 3, project: 'landing-page', branch: 'main', status: 'Failed', url: null, time: '1 day ago' },
];

// --- STYLED COMPONENTS ---
const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
`;

const MainContent = styled.main`
  flex: 1;
  padding: ${theme.spacing[6]} ${theme.spacing[10]};
  background-color: ${theme.colors.gray50};
`;

const TopHeader = styled.header`
  display: flex; justify-content: space-between; align-items: center;
`;
const TopHeaderTitle = styled.h1`
  font-size: 24px; font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray900}; margin: 0;
`;
const HeaderActions = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
`;
const IconGroup = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
  svg { font-size: 20px; color: ${theme.colors.gray500}; cursor: pointer; }
`;
const ProfileIcon = styled.div`
  width: 32px; height: 32px; border-radius: 50%;
  background-color: ${theme.colors.gray900}; cursor: pointer;
`;
const Button = styled.button`
  display: flex; align-items: center; gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[4]};
  border-radius: ${theme.radii.lg}; font-size: 14px;
  font-weight: ${theme.fontWeights.medium}; cursor: pointer;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  transition: background-color 0.2s;
  &:hover { background-color: #2563EB; }
`;

const DeploymentsHeader = styled.div`
  margin-top: ${theme.spacing[8]};
  margin-bottom: ${theme.spacing[6]};
  .title-group { display: flex; align-items: center; gap: ${theme.spacing[3]}; }
  h2 { font-size: 30px; font-weight: ${theme.fontWeights.bold}; margin: 0; }
  p { font-size: 16px; color: ${theme.colors.gray500}; margin: 4px 0 0 0; }
`;

const CountBadge = styled.span`
  font-size: 14px; font-weight: ${theme.fontWeights.medium};
  background-color: ${theme.colors.gray200};
  color: ${theme.colors.gray900};
  padding: 2px 8px;
  border-radius: ${theme.radii.md};
`;

const FilterBar = styled.div`
  display: flex; gap: ${theme.spacing[4]};
  padding: ${theme.spacing[4]};
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  margin-bottom: ${theme.spacing[8]};
`;
const InputContainer = styled.div`
  flex: 1; position: relative;
  svg { position: absolute; left: 14px; top: 12px; color: ${theme.colors.gray400}; }
`;
const SearchInput = styled.input`
  width: 100%; height: 44px;
  padding: 0 16px 0 40px;
  border-radius: ${theme.radii.lg};
  border: 1px solid ${theme.colors.gray200};
  background-color: ${theme.colors.white};
  &:focus { border-color: ${theme.colors.primary}; outline: none; }
`;
const Dropdown = styled.select`
  height: 44px; padding: 0 16px;
  border-radius: ${theme.radii.lg};
  border: 1px solid ${theme.colors.gray200};
  background-color: ${theme.colors.white};
  color: ${theme.colors.gray900};
  -webkit-appearance: none; appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.5rem center; background-repeat: no-repeat;
  background-size: 1.5em 1.5em; padding-right: 2.5rem;
`;

const SectionHeader = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: ${theme.spacing[4]};
  .title-group { display: flex; align-items: center; gap: ${theme.spacing[3]}; }
  h3 { font-size: 20px; font-weight: ${theme.fontWeights.semibold}; margin: 0; }
  p { font-size: 14px; color: ${theme.colors.gray500}; margin: 4px 0 0 0; }
`;

const ViewActions = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[2]};
`;
const ToggleButtonGroup = styled.div`
  display: flex; background-color: ${theme.colors.gray100};
  padding: ${theme.spacing[1]}; border-radius: ${theme.radii.lg};
`;
const ToggleButton = styled.button<{ isActive: boolean }>`
  padding: 6px 10px; border: none;
  border-radius: ${theme.radii.md};
  background-color: ${props => props.isActive ? theme.colors.white : 'transparent'};
  color: ${theme.colors.gray900}; cursor: pointer; display: flex; align-items: center;
  transition: background-color 0.2s;
  box-shadow: ${props => props.isActive ? '0 1px 2px 0 rgb(0 0 0 / 0.05)' : 'none'};
`;
const ViewAllButton = styled.button`
  display: flex; align-items: center; gap: ${theme.spacing[2]};
  background: ${theme.colors.white}; border: 1px solid ${theme.colors.gray200};
  padding: 6px 12px; border-radius: ${theme.radii.lg};
  font-weight: ${theme.fontWeights.medium}; font-size: 14px; cursor: pointer;
  &:hover { background-color: ${theme.colors.gray50}; }
`;

// --- GRID VIEW STYLES ---
const DeploymentsGrid = styled.div`
  display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: ${theme.spacing[6]};
`;
const DeploymentCard = styled.div`
  background-color: ${theme.colors.white}; border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl}; padding: ${theme.spacing[5]};
`;
const CardHeader = styled.div`
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: ${theme.spacing[3]};
  h4 { font-size: 16px; font-weight: ${theme.fontWeights.semibold}; margin: 0; }
`;
const LambdaIcon = styled.div`
  width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
  background-color: ${theme.colors.gray100}; border-radius: ${theme.radii.lg};
  font-family: monospace; font-size: 20px; color: #D97706;
`;
const CardStatusPill = styled.span<{ status: string }>`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 10px; border-radius: ${theme.radii.full};
  font-size: 12px; font-weight: ${theme.fontWeights.medium};
  ${({ status }) => {
    if (status === 'Deployed') return `background-color: #D1FAE5; color: #10B981;`;
    if (status === 'Deploying') return `background-color: #DBEAFE; color: #3B82F6;`;
  }}
  @keyframes spin { 100% { transform: rotate(360deg); } }
  .spinning { animation: spin 1s linear infinite; }
`;
const CardFooter = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid ${theme.colors.gray200};
  padding-top: ${theme.spacing[4]}; margin-top: ${theme.spacing[4]};
  font-size: 14px; color: ${theme.colors.gray500};
`;
const MetaInfo = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[2]};
`;

// --- LIST VIEW STYLES ---
const DeploymentsListContainer = styled.div`
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl};
`;
const ListTable = styled.div`
  display: grid; grid-template-columns: 2fr 1.5fr 1fr 1fr 1.5fr;
  width: 100%; gap: ${theme.spacing[4]};
`;
const ListHeader = styled(ListTable)`
  padding: ${theme.spacing[3]} ${theme.spacing[4]}; color: ${theme.colors.gray500};
  font-size: 12px; font-weight: ${theme.fontWeights.medium};
  text-transform: uppercase; letter-spacing: 0.05em;
  border-bottom: 1px solid ${theme.colors.gray200};
`;
const ListRow = styled(ListTable)`
  padding: ${theme.spacing[4]}; align-items: center;
  border-bottom: 1px solid ${theme.colors.gray200}; font-size: 14px;
  color: ${theme.colors.gray900};
  &:last-child { border-bottom: none; }
  .branch, .time { display: flex; align-items: center; gap: ${theme.spacing[2]}; color: ${theme.colors.gray500}; }
`;
const ListStatusPill = styled.span<{ status: string }>`
  display: inline-flex; align-items: center; padding: 4px 10px;
  border-radius: ${theme.radii.full}; font-size: 12px;
  font-weight: ${theme.fontWeights.medium};
  &::before {
    content: ''; display: inline-block; width: 6px; height: 6px;
    border-radius: 50%; margin-right: 6px;
  }
  ${({ status }) => {
    if (status === 'Success') return `background-color: #D1FAE5; color: #10B981; &::before { background-color: #10B981; }`;
    if (status === 'Building') return `background-color: #FEF3C7; color: #D97706; &::before { background-color: #D97706; }`;
    if (status === 'Failed') return `background-color: #FEE2E2; color: #EF4444; &::before { background-color: #EF4444; }`;
  }}
`;
const ViewLink = styled(Link)`
  color: ${theme.colors.primary}; font-weight: ${theme.fontWeights.medium};
  text-decoration: none; display: flex; align-items: center;
  gap: 0.5rem;
  &:hover { text-decoration: underline; }
`;

// --- The Main Component ---
const DeploymentsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState('list'); // Default to list view

  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Sidebar />
        
        <MainContent>
          <TopHeader>
            <TopHeaderTitle>Deployments</TopHeaderTitle>
            <HeaderActions>
              <IconGroup><FiBell /><ProfileIcon /><FiSun /></IconGroup>
            </HeaderActions>
          </TopHeader>

          <DeploymentsHeader>
            <div className="title-group">
              <FiActivity size={32} />
              <h2>Deployments <CountBadge>{listDeploymentsData.length}</CountBadge></h2>
            </div>
            <p>Manage and monitor all your project deployments</p>
          </DeploymentsHeader>
          
          <Button><FiPlus size={16} /> New Deployment</Button>

          <FilterBar style={{ marginTop: theme.spacing[8] }}>
            <InputContainer>
              <FiSearch size={20} />
              <SearchInput placeholder="Search projects or branches..." />
            </InputContainer>
            <Dropdown>
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="building">Building</option>
              <option value="failed">Failed</option>
            </Dropdown>
            <FiFilter size={24} color={theme.colors.gray400} style={{ alignSelf: 'center' }}/>
          </FilterBar>

          <SectionHeader>
            <div className='title-group'>
              <FiActivity />
              <h3>Recent Deployments</h3>
            </div>
            <ViewActions>
              <ToggleButtonGroup>
                <ToggleButton isActive={viewMode === 'grid'} onClick={() => setViewMode('grid')}><FiGrid /></ToggleButton>
                <ToggleButton isActive={viewMode === 'list'} onClick={() => setViewMode('list')}><FiList /></ToggleButton>
              </ToggleButtonGroup>
              <ViewAllButton>View All <FiExternalLink /></ViewAllButton>
            </ViewActions>
          </SectionHeader>

          {viewMode === 'grid' ? (
            <DeploymentsGrid>
              {cardDeploymentsData.map(dep => (
                <DeploymentCard key={dep.id}>
                  <CardHeader><h4>{dep.name}</h4><LambdaIcon>λ</LambdaIcon></CardHeader>
                  <CardStatusPill status={dep.status}>
                    {dep.status === 'Deployed' && <FiCheckCircle />}
                    {dep.status === 'Deploying' && <FiLoader className="spinning" />}
                    {dep.status}
                  </CardStatusPill>
                  <CardFooter>
                    <MetaInfo>Production branch</MetaInfo>
                    <MetaInfo><FiGitBranch /> {dep.branch}</MetaInfo>
                  </CardFooter>
                  <CardFooter style={{ borderTop: 'none', paddingTop: theme.spacing[2] }}>
                    <MetaInfo>Last update</MetaInfo>
                    <MetaInfo><FiClock /> {dep.lastUpdate}</MetaInfo>
                  </CardFooter>
                </DeploymentCard>
              ))}
            </DeploymentsGrid>
          ) : (
            <DeploymentsListContainer>
              <ListHeader>
                <div>Project</div><div>Branch</div><div>Status</div><div>URL</div><div>Time</div>
              </ListHeader>
              {listDeploymentsData.map((dep) => (
                <ListRow key={dep.id}>
                  <div>{dep.project}</div>
                  <div className="branch"><FiGitBranch /> {dep.branch}</div>
                  <div><ListStatusPill status={dep.status}>{dep.status}</ListStatusPill></div>
                  <div>
                    {dep.url ? (
                      <ViewLink to={dep.url}>View <FiExternalLink size={12}/></ViewLink>
                    ) : '—'}
                  </div>
                  <div className="time"><FiClock /> {dep.time}</div>
                </ListRow>
              ))}
            </DeploymentsListContainer>
          )}

        </MainContent>
      </PageWrapper>
    </>
  );
};

export default DeploymentsPage;