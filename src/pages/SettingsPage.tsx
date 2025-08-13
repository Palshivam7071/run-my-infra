import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';

// --- Component Imports ---
import Sidebar from '../components/Sidebar';

// --- ICONS ---
import {
    FiBell, FiSun, FiSettings, FiUser, FiLink2, FiCloud, FiBell as FiBellIcon, FiShield, FiAlertTriangle, FiTrash2, FiPlus, FiExternalLink
} from 'react-icons/fi';
import { FaGithub, FaAws } from 'react-icons/fa';


// --- GLOBAL STYLES & THEME ---
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  body { margin: 0; font-family: 'Inter', sans-serif; background-color: #F9FAFB; color: #111827; }
  * { box-sizing: border-box; }
`;

const theme = {
  colors: {
    primary: '#3B82F6', white: '#FFFFFF', gray50: '#F9FAFB', gray100: '#F3F4F6',
    gray200: '#E5E7EB', gray300: '#D1D5DB', gray400: '#9CA3AF', gray500: '#6B7280', 
    gray900: '#111827', green: '#10B981', greenLight: '#D1FAE5',
    red: '#EF4444', redLight: '#FEE2E2',
  },
  spacing: {
    '1': '4px', '2': '8px', '3': '12px', '4': '16px', '5': '20px', '6': '24px', '8': '32px', '10': '40px',
  },
  radii: { md: '6px', lg: '8px', xl: '12px', full: '9999px' },
  fontWeights: { regular: 400, medium: 500, semibold: 600, bold: 700 }
};

// --- STYLED COMPONENTS ---
const PageWrapper = styled.div`
  display: flex; min-height: 100vh;
`;
const MainContent = styled.main`
  flex: 1; padding: ${theme.spacing[6]} ${theme.spacing[10]};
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

const PageHeader = styled.div`
  margin-top: ${theme.spacing[8]}; margin-bottom: ${theme.spacing[8]};
  .title-group {
    display: flex; align-items: center; gap: ${theme.spacing[3]};
    h2 { font-size: 30px; font-weight: ${theme.fontWeights.bold}; margin: 0; }
    p { font-size: 16px; color: ${theme.colors.gray500}; margin: 4px 0 0 0; }
  }
`;

const Card = styled.div`
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  margin-bottom: ${theme.spacing[8]};
`;
const CardHeader = styled.div`
  padding: ${theme.spacing[5]} ${theme.spacing[6]};
  border-bottom: 1px solid ${theme.colors.gray200};
  .title-group {
    display: flex; align-items: center; gap: ${theme.spacing[3]};
    h3 { font-size: 20px; font-weight: ${theme.fontWeights.semibold}; margin: 0; }
    p { font-size: 14px; color: ${theme.colors.gray500}; margin: 4px 0 0 0; }
  }
`;
const CardBody = styled.div`
  padding: ${theme.spacing[6]};
`;
const CardFooter = styled.div`
  padding: ${theme.spacing[4]} ${theme.spacing[6]};
  background-color: ${theme.colors.gray50};
  border-top: 1px solid ${theme.colors.gray200};
  text-align: right;
  border-bottom-left-radius: ${theme.radii.xl};
  border-bottom-right-radius: ${theme.radii.xl};
`;

const Button = styled.button<{ variant?: 'primary' | 'outline' | 'danger' }>`
  display: inline-flex; align-items: center; gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[4]};
  border-radius: ${theme.radii.lg}; font-size: 14px;
  font-weight: ${theme.fontWeights.medium}; cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s;

  ${({ variant = 'primary' }) => {
    if (variant === 'danger') return `
      background-color: ${theme.colors.red}; color: ${theme.colors.white};
      &:hover { background-color: #D73737; }
    `;
    if (variant === 'outline') return `
      background-color: ${theme.colors.white}; color: ${theme.colors.gray900};
      border-color: ${theme.colors.gray200};
      &:hover { background-color: ${theme.colors.gray50}; }
    `;
    return `
      background-color: ${theme.colors.primary}; color: ${theme.colors.white};
      &:hover { background-color: #2563EB; }
    `;
  }}
`;

const FormGroup = styled.div`
  display: grid; grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing[6]};
  align-items: top;
`;
const FormField = styled.div`
  label {
    display: block; font-size: 14px; font-weight: ${theme.fontWeights.medium};
    color: ${theme.colors.gray900}; margin-bottom: ${theme.spacing[2]};
  }
  input {
    width: 100%; height: 44px; padding: 0 16px;
    border-radius: ${theme.radii.lg}; border: 1px solid ${theme.colors.gray200};
    background-color: ${theme.colors.white};
    &:focus { border-color: ${theme.colors.primary}; outline: none; }
  }
`;
const AvatarGroup = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
  img { width: 64px; height: 64px; border-radius: 50%; }
  p { font-size: 12px; color: ${theme.colors.gray500}; }
`;

const ListItem = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  padding: ${theme.spacing[4]} 0;
  border-bottom: 1px solid ${theme.colors.gray200};
  &:last-child { border-bottom: none; }
`;
const ListItemContent = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
  .icon-bg {
    width: 40px; height: 40px; border-radius: 50%;
    background-color: ${theme.colors.gray100}; display: flex;
    align-items: center; justify-content: center;
    svg { color: ${theme.colors.gray500}; }
  }
  h4 { font-weight: ${theme.fontWeights.medium}; margin: 0 0 4px 0; font-size: 14px; }
  p { color: ${theme.colors.gray500}; font-size: 14px; margin: 0; }
`;
const StatusPill = styled.span<{ active?: boolean }>`
  padding: 4px 10px; border-radius: ${theme.radii.full};
  font-size: 12px; font-weight: ${theme.fontWeights.medium};
  background-color: ${props => props.active ? theme.colors.greenLight : theme.colors.gray100};
  color: ${props => props.active ? theme.colors.green : theme.colors.gray500};
`;

const ToggleSwitchContainer = styled.label`
  position: relative; display: inline-block;
  width: 44px; height: 24px;
  input { opacity: 0; width: 0; height: 0; }
`;
const ToggleSlider = styled.span`
  position: absolute; cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: ${theme.colors.gray200};
  transition: .4s; border-radius: 24px;
  &:before {
    position: absolute; content: "";
    height: 18px; width: 18px; left: 3px; bottom: 3px;
    background-color: white; transition: .4s;
    border-radius: 50%;
  }
  input:checked + & { background-color: ${theme.colors.primary}; }
  input:checked + &:before { transform: translateX(20px); }
`;

const DangerZoneCard = styled(Card)`
  border-color: ${theme.colors.red};
  background-color: ${theme.colors.redLight};
`;
const WarningMessage = styled.div`
  display: flex; align-items: flex-start; gap: ${theme.spacing[3]};
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.red};
  border-radius: ${theme.radii.lg};
  padding: ${theme.spacing[4]};
  font-size: 14px;
  svg { color: ${theme.colors.red}; margin-top: 2px; flex-shrink: 0; }
  strong { color: ${theme.colors.gray900}; }
`;

// --- The Main Component ---
const SettingsPage: React.FC = () => {
    const [notifications, setNotifications] = useState({
        success: true,
        failures: true,
        warnings: true,
        reports: false,
    });

    const handleToggle = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Sidebar />
        <MainContent>
            <TopHeader>
                <TopHeaderTitle>Settings</TopHeaderTitle>
                <HeaderActions><IconGroup><FiBell /><ProfileIcon /><FiSun /></IconGroup></HeaderActions>
            </TopHeader>

            <PageHeader>
                <div className='title-group'>
                    <FiSettings size={32} />
                    <div>
                        <h2>Settings</h2>
                        <p>Manage your account preferences and integrations</p>
                    </div>
                </div>
            </PageHeader>
            
            <Card>
                <CardHeader>
                    <div className='title-group'>
                        <FiUser />
                        <div><h3>Profile Information</h3><p>Update your personal information and preferences</p></div>
                    </div>
                </CardHeader>
                <CardBody>
                    <FormGroup>
                        <FormField>
                            <label>Full Name</label>
                            <input type="text" defaultValue="John Doe" />
                        </FormField>
                        <FormField>
                            <label>Email Address</label>
                            <input type="email" defaultValue="john.doe@example.com" readOnly />
                        </FormField>
                        <FormField>
                            <label>Your Avatar</label>
                            <AvatarGroup>
                                <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Avatar"/>
                                <div>
                                    <Button variant="outline">Change Avatar</Button>
                                    <p>JPG, PNG or GIF. Max size of 2MB.</p>
                                </div>
                            </AvatarGroup>
                        </FormField>
                        <FormField>
                            <label>Company (Optional)</label>
                            <input type="text" defaultValue="Acme Inc." />
                        </FormField>
                    </FormGroup>
                </CardBody>
                <CardFooter>
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <div className='title-group'><FiLink2/><div><h3>Connected Accounts</h3><p>Manage your connected service accounts</p></div></div>
                </CardHeader>
                <CardBody>
                    <ListItem>
                        <ListItemContent>
                            <div className='icon-bg'><FaGithub size={20}/></div>
                            <div><h4>GitHub</h4><p>johndoe • john.doe@example.com</p></div>
                            <StatusPill active>Connected</StatusPill>
                        </ListItemContent>
                        <Button variant="outline"><FiExternalLink size={16}/> Manage</Button>
                    </ListItem>
                </CardBody>
            </Card>

            <Card>
                <CardHeader>
                    <div className='title-group'><FiCloud/><div><h3>AWS Accounts</h3><p>Manage your connected AWS accounts</p></div></div>
                </CardHeader>
                <CardBody>
                    <ListItem>
                        <ListItemContent>
                            <div className='icon-bg'><FaAws size={20}/></div>
                            <div><h4>Production AWS</h4><p>Account: 1234567890 • Region: us-east-1</p></div>
                            <StatusPill active>Active</StatusPill>
                        </ListItemContent>
                        <div><Button variant="outline">Configure</Button> <Button variant="outline">Remove</Button></div>
                    </ListItem>
                    <ListItem>
                        <ListItemContent>
                            <div className='icon-bg'><FaAws size={20}/></div>
                            <div><h4>Staging AWS</h4><p>Account: 987654321098 • Region: us-west-2</p></div>
                            <StatusPill active>Active</StatusPill>
                        </ListItemContent>
                        <div><Button variant="outline">Configure</Button> <Button variant="outline">Remove</Button></div>
                    </ListItem>
                    <ListItem>
                        <Button variant="outline"><FiPlus/> Add AWS Account</Button>
                    </ListItem>
                </CardBody>
            </Card>

            <Card>
                <CardHeader>
                    <div className='title-group'><FiBellIcon/><div><h3>Notification Preferences</h3><p>Configure when and how you receive notifications</p></div></div>
                </CardHeader>
                <CardBody>
                    <ListItem>
                        <ListItemContent>
                           <div><h4>Deployment Success</h4><p>Get notified when deployments complete successfully</p></div>
                        </ListItemContent>
                        <ToggleSwitchContainer><input type="checkbox" checked={notifications.success} onChange={() => handleToggle('success')} /><ToggleSlider /></ToggleSwitchContainer>
                    </ListItem>
                    <ListItem>
                        <ListItemContent>
                           <div><h4>Deployment Failures</h4><p>Get notified when deployments fail</p></div>
                        </ListItemContent>
                        <ToggleSwitchContainer><input type="checkbox" checked={notifications.failures} onChange={() => handleToggle('failures')} /><ToggleSlider /></ToggleSwitchContainer>
                    </ListItem>
                    <ListItem>
                        <ListItemContent>
                           <div><h4>Low Credit Warnings</h4><p>Get notified when your credits are running low</p></div>
                        </ListItemContent>
                        <ToggleSwitchContainer><input type="checkbox" checked={notifications.warnings} onChange={() => handleToggle('warnings')} /><ToggleSlider /></ToggleSwitchContainer>
                    </ListItem>
                    <ListItem>
                        <ListItemContent>
                           <div><h4>Weekly Reports</h4><p>Receive weekly deployment summaries</p></div>
                        </ListItemContent>
                        <ToggleSwitchContainer><input type="checkbox" checked={notifications.reports} onChange={() => handleToggle('reports')} /><ToggleSlider /></ToggleSwitchContainer>
                    </ListItem>
                </CardBody>
            </Card>
            
            <Card>
                <CardHeader>
                    <div className='title-group'><FiShield/><div><h3>Security</h3><p>Manage your account security settings</p></div></div>
                </CardHeader>
                <CardBody>
                     <ListItem>
                        <ListItemContent>
                           <div><h4>Two-Factor Authentication</h4><p>Add an extra layer of security to your account</p></div>
                        </ListItemContent>
                        <Button variant="outline">Enable 2FA</Button>
                    </ListItem>
                     <ListItem>
                        <ListItemContent>
                           <div><h4>Change Password</h4><p>Update your account password</p></div>
                        </ListItemContent>
                        <Button variant="outline">Change</Button>
                    </ListItem>
                </CardBody>
            </Card>

            <DangerZoneCard>
                <CardHeader>
                    <div className='title-group'><FiAlertTriangle/><div><h3>Danger Zone</h3><p>Irreversible and destructive actions</p></div></div>
                </CardHeader>
                <CardBody>
                    <WarningMessage>
                        <FiAlertTriangle size={20}/>
                        <div><strong>Warning:</strong> Deleting your account is permanent and cannot be undone. All your deployments, data, and settings will be permanently removed.</div>
                    </WarningMessage>
                </CardBody>
                <CardFooter>
                    <Button variant="danger"><FiTrash2 size={16}/> Delete Account</Button>
                </CardFooter>
            </DangerZoneCard>

        </MainContent>
      </PageWrapper>
    </>
  );
};

export default SettingsPage;