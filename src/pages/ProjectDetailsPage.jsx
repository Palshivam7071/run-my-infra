import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { useNavigate } from 'react-router-dom';

// --- Component Imports ---
import Sidebar from '../components/Sidebar';

// --- ICONS ---
import {
  FiBell, FiSun, FiCheckCircle, FiGitBranch, FiExternalLink, FiClock, FiActivity,
  FiArrowLeft, FiPlay, FiTerminal, FiSettings, FiEdit2
} from 'react-icons/fi';

// --- GLOBAL STYLES & THEME ---
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono&display=swap');
  
  body { margin: 0; font-family: 'Inter', sans-serif; background-color: #F9FAFB; color: #111827; }
  * { box-sizing: border-box; }
`;

const theme = {
  colors: {
    primary: '#3B82F6', primaryText: '#4338CA', primaryLight: '#EBF0FF',
    white: '#FFFFFF', gray50: '#F9FAFB', gray100: '#F3F4F6',
    gray200: '#E5E7EB', gray400: '#9CA3AF', gray500: '#6B7280',
    gray900: '#111827', green: '#10B981', greenLight: '#D1FAE5',
    red: '#EF4444', redLight: '#FEE2E2', logsBg: '#0D1117'
  },
  spacing: {
    '1': '4px', '2': '8px', '3': '12px', '4': '16px', '5': '20px', '6': '24px', '8': '32px', '10': '40px', '12': '48px',
  },
  radii: { md: '6px', lg: '8px', xl: '12px', full: '9999px' },
  fontWeights: { regular: 400, medium: 500, semibold: 600, bold: 700 }
};

// --- MOCK DATA ---
const deploymentHistoryData = [
    { commit: 'feat: add user dashboard', hash: 'a1b2c3d', status: 'Success', timestamp: '2 hours ago', duration: '2m 34s' },
    { commit: 'fix: responsive mobile layout', hash: 'e4f5g6h', status: 'Success', timestamp: '1 day ago', duration: '3m 12s' },
    { commit: 'style: update color scheme', hash: 'i7j8k9l', status: 'Failed', timestamp: '2 days ago', duration: '1m 45s' },
];

const logsData = [
    '[14:30:25] Starting deployment...',
    '[14:30:26] Cloning repository johndoe/my-awesome-app',
    '[14:30:28] Installing dependencies...',
    '[14:30:45] Building React application...',
    '[14:32:12] Optimizing bundle...',
    '[14:32:45] Uploading to AWS S3...',
    '[14:32:58] Configuring CloudFront distribution...',
    '[14:33:15] Deployment completed successfully!',
    '[14:33:16] Live at: https://my-awesome-app.aws.example.com'
];

const envVarsData = [
    { name: 'NODE_ENV', value: 'production' },
    { name: 'REACT_APP_API_URL', value: 'https://api.example.com' },
    { name: 'PORT', value: '3000' },
];


// --- STYLED COMPONENTS ---
const PageWrapper = styled.div`
  display: flex; min-height: 100vh;
`;
const MainContent = styled.main`
  flex: 1; padding: ${theme.spacing[6]} ${theme.spacing[10]};
  background-color: ${theme.colors.gray50};
`;
const Header = styled.header`
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: ${theme.spacing[6]};
`;
const HeaderTitle = styled.h1`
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
const ProjectHeader = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  margin-top: ${theme.spacing[6]}; margin-bottom: ${theme.spacing[6]};
`;

// CORRECTED: Removed all TypeScript syntax
const Button = styled.button`
  display: flex; align-items: center; gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[4]};
  border-radius: ${theme.radii.lg}; font-size: 14px;
  font-weight: ${theme.fontWeights.medium}; cursor: pointer;
  border: 1px solid ${props => props.variant === 'primary' ? theme.colors.primary : theme.colors.gray200};
  background-color: ${props => props.variant === 'primary' ? theme.colors.primary : theme.colors.white};
  color: ${props => props.variant === 'primary' ? theme.colors.white : theme.colors.gray900};
  transition: all 0.2s;
  &:hover { background-color: ${props => props.variant === 'primary' ? '#2563EB' : theme.colors.gray50}; }
`;

const BackButton = styled(Button)`
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
`;
const ProjectInfo = styled.div`
  h2 { font-size: 30px; font-weight: ${theme.fontWeights.bold}; margin: 0; }
`;
const ProjectMeta = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[3]};
  margin-top: ${theme.spacing[2]}; color: ${theme.colors.gray500}; font-size: 14px;
  span { display: flex; align-items: center; gap: ${theme.spacing[2]}; }
  .separator { color: ${theme.colors.gray200}; }
`;
const FrameworkTag = styled.div`
  background-color: ${theme.colors.gray100}; color: ${theme.colors.gray900};
  padding: 2px 10px; border-radius: ${theme.radii.full};
  font-size: 12px; font-weight: ${theme.fontWeights.medium};
`;
const StatusCard = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  background-color: ${theme.colors.greenLight}; border: 1px solid ${theme.colors.green};
  padding: ${theme.spacing[4]}; border-radius: ${theme.radii.xl}; margin-bottom: ${theme.spacing[6]};
  .content { display: flex; align-items: center; gap: ${theme.spacing[4]}; }
  .icon { color: ${theme.colors.green}; }
  .text h3 { margin: 0 0 4px 0; font-size: 16px; font-weight: ${theme.fontWeights.semibold}; color: ${theme.colors.gray900}; }
  .text p { margin: 0; font-size: 14px; color: ${theme.colors.gray500}; }
`;

// CORRECTED: Removed all TypeScript syntax
const StatusPill = styled.span`
  display: inline-flex; align-items: center; padding: 4px 10px;
  border-radius: ${theme.radii.full}; font-size: 12px; font-weight: ${theme.fontWeights.medium};
  ${({ status }) => {
    const color = status === 'Success' ? theme.colors.green : theme.colors.red;
    const bgColor = status === 'Success' ? theme.colors.greenLight : theme.colors.redLight;
    return `background-color: ${bgColor}; color: ${color};`;
  }}
`;
const TabsContainer = styled.div`
  display: flex; gap: ${theme.spacing[2]}; background-color: ${theme.colors.gray100};
  padding: ${theme.spacing[1]}; border-radius: ${theme.radii.lg}; margin-bottom: ${theme.spacing[8]};
`;

// CORRECTED: Removed all TypeScript syntax
const TabButton = styled.button`
  flex: 1; padding: ${theme.spacing[2]} ${theme.spacing[4]}; border: none;
  border-radius: ${theme.radii.md};
  background-color: ${props => props.isActive ? theme.colors.white : 'transparent'};
  color: ${theme.colors.gray900}; font-weight: ${theme.fontWeights.medium};
  font-size: 14px; cursor: pointer; display: flex;
  justify-content: center; align-items: center; gap: ${theme.spacing[2]};
  transition: background-color 0.2s;
  &:hover { background-color: ${props => !props.isActive && theme.colors.gray200}; }
`;

const ContentContainer = styled.div`
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  padding: ${theme.spacing[6]};
`;

const SectionHeader = styled.div`
  margin-bottom: ${theme.spacing[4]};
  .title-group { display: flex; align-items: center; gap: ${theme.spacing[3]}; }
  h3 { font-size: 20px; font-weight: ${theme.fontWeights.semibold}; margin: 0; }
  p { font-size: 14px; color: ${theme.colors.gray500}; margin: 4px 0 0 0; }
`;

const HistoryTable = styled.div`
  display: grid; grid-template-columns: 3fr 1fr 1.5fr 1fr;
  width: 100%; gap: ${theme.spacing[4]};
`;
const HistoryTableHeader = styled(HistoryTable)`
  padding: ${theme.spacing[3]} ${theme.spacing[4]}; color: ${theme.colors.gray500};
  font-size: 12px; font-weight: ${theme.fontWeights.medium}; text-transform: uppercase;
  letter-spacing: 0.05em; border-bottom: 1px solid ${theme.colors.gray200};
`;
const HistoryTableRow = styled(HistoryTable)`
  padding: ${theme.spacing[4]}; align-items: center; border-bottom: 1px solid ${theme.colors.gray200};
  font-size: 14px; color: ${theme.colors.gray900};
  &:last-child { border-bottom: none; }
`;
const CommitCell = styled.div`
  font-weight: ${theme.fontWeights.medium};
  .hash { font-family: monospace; color: ${theme.colors.gray500}; font-size: 12px; margin-top: 4px; }
`;
const TimestampCell = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[2]};
  color: ${theme.colors.gray500};
`;

const TerminalView = styled.div`
  background-color: ${theme.colors.logsBg};
  color: ${theme.colors.gray200};
  font-family: 'Roboto Mono', monospace;
  padding: ${theme.spacing[4]};
  border-radius: ${theme.radii.lg};
  font-size: 14px;
`;
const LogLine = styled.div`
  white-space: pre-wrap;
  line-height: 1.5;
`;

const EnvVarGrid = styled.div`
  display: grid; gap: ${theme.spacing[4]};
`;
const EnvVarItem = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; /* Changed to 1fr 1fr for equal columns */
  gap: ${theme.spacing[4]};
  align-items: end; /* Aligns items to the bottom */

  /* This will target the second div inside EnvVarItem */
  & > div:last-child {
    grid-column: span 1; /* Ensure it takes one column */
  }
`;
const VarLabel = styled.label`
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.gray900};
  display: block; margin-bottom: ${theme.spacing[2]};
  font-size: 14px;
`;
const VarInput = styled.input`
  width: 100%; height: 44px; padding: 0 16px;
  border-radius: ${theme.radii.lg}; border: 1px solid ${theme.colors.gray200};
  background-color: ${theme.colors.white}; /* Changed to white for better contrast */
  color: ${theme.colors.gray900};
  font-size: 14px;
  &::placeholder {
    color: ${theme.colors.gray400};
  }
`;
const EditConfigButton = styled(Button)`
  margin-top: ${theme.spacing[6]};
`;

// --- The Main Component ---
const ProjectDetailsPage = () => {
  const [activeTab, setActiveTab] = useState('history');
  const navigate = useNavigate();

  const renderContent = () => {
    switch (activeTab) {
      case 'history':
        return (
          <ContentContainer>
            <SectionHeader>
              <div className="title-group"><FiActivity /><h3>Deployment History</h3></div>
              <p>Track all deployments for this project</p>
            </SectionHeader>
            <div>
              <HistoryTableHeader>
                <div>Commit</div><div>Status</div><div>Timestamp</div><div>Duration</div>
              </HistoryTableHeader>
              {deploymentHistoryData.map((item, index) => (
                <HistoryTableRow key={index}>
                  <CommitCell><div>{item.commit}</div><div className="hash">{item.hash}</div></CommitCell>
                  <div><StatusPill status={item.status}>{item.status}</StatusPill></div>
                  <TimestampCell><FiClock /> {item.timestamp}</TimestampCell>
                  <div>{item.duration}</div>
                </HistoryTableRow>
              ))}
            </div>
          </ContentContainer>
        );
      case 'logs':
        return (
          <ContentContainer>
             <SectionHeader>
                <div className="title-group"><FiTerminal /><h3>Latest Deployment Logs</h3></div>
                <p>Real-time logs from your most recent deployment</p>
            </SectionHeader>
            <TerminalView>
              {logsData.map((line, index) => (
                <LogLine key={index}>{line}</LogLine>
              ))}
            </TerminalView>
          </ContentContainer>
        );
      case 'config':
        return (
          <ContentContainer>
             <SectionHeader>
                <div className="title-group"><FiSettings /><h3>Environment Configuration</h3></div>
                <p>Manage environment variables for this deployment</p>
            </SectionHeader>
            <EnvVarGrid>
              {envVarsData.map((envVar, index) => (
                <EnvVarItem key={index}>
                    <div>
                        <VarLabel>Variable Name</VarLabel>
                        <VarInput type="text" readOnly defaultValue={envVar.name} />
                    </div>
                    <div>
                        <VarLabel>Value</VarLabel>
                        <VarInput type="text" readOnly defaultValue={envVar.value} />
                    </div>
                </EnvVarItem>
              ))}
            </EnvVarGrid>
            <div style={{ textAlign: 'center' }}>
                <EditConfigButton variant="outline"><FiEdit2 /> Edit Configuration</EditConfigButton>
            </div>
          </ContentContainer>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Sidebar />
        <MainContent>
          <Header>
            <HeaderTitle>Project</HeaderTitle>
            <HeaderActions><IconGroup><FiBell /><ProfileIcon /><FiSun /></IconGroup></HeaderActions>
          </Header>

          <BackButton variant="outline" onClick={() => navigate('/')}>
            <FiArrowLeft /> Back to Deployments
          </BackButton>

          <ProjectHeader>
            <ProjectInfo>
              <h2>my-awesome-app</h2>
              <ProjectMeta>
                <span><FiGitBranch size={16} /> main</span><span className="separator">•</span>
                <span>johndoe/my-awesome-app</span><span className="separator">•</span>
                <FrameworkTag>React</FrameworkTag>
              </ProjectMeta>
            </ProjectInfo>
            <HeaderActions>
              <Button variant="outline"><FiExternalLink /> View Live</Button>
              <Button variant="primary"><FiPlay /> Redeploy</Button>
            </HeaderActions>
          </ProjectHeader>
          
          <StatusCard>
            <div className="content">
              <FiCheckCircle size={24} className="icon"/>
              <div className="text">
                  <h3>Deployment Successful</h3>
                  <p>Last deployed 2 hours ago</p>
              </div>
            </div>
            <StatusPill status="Success">Success</StatusPill>
          </StatusCard>

          <TabsContainer>
              <TabButton isActive={activeTab === 'history'} onClick={() => setActiveTab('history')}>
                <FiActivity /> Deployment History
              </TabButton>
              <TabButton isActive={activeTab === 'logs'} onClick={() => setActiveTab('logs')}>
                <FiTerminal /> Logs
              </TabButton>
              <TabButton isActive={activeTab === 'config'} onClick={() => setActiveTab('config')}>
                <FiSettings /> Environment Config
              </TabButton>
          </TabsContainer>

          {renderContent()}

        </MainContent>
      </PageWrapper>
    </>
  );
};

export default ProjectDetailsPage;