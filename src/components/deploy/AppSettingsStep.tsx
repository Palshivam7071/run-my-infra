import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FiSettings, FiCheckCircle, FiTerminal, FiTrash2, FiPlus, FiGitPullRequest, FiZap, FiArrowLeft, FiLoader } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaDocker, FaRocket } from 'react-icons/fa';
import { SiNextdotjs } from 'react-icons/si';

// --- Type Definitions ---
export interface EnvVariable { id: number; name: string; value: string; }
export interface AppSettings {
  projectType: string;
  buildCommand: string;
  outputDir: string;
  envVariables: EnvVariable[];
  autoDeploy: boolean;
}
export interface AppSettingsStepProps {
  detectedType: string;
  repoName: string | null;
  onSaveAndDeploy: (settings: AppSettings) => Promise<{ success: boolean; message: string }>;
  onBack: () => void;
}

// --- Static Data & Smart Defaults ---
const projectTypes = [
  { id: 'React', name: 'Create React App', description: 'CRA application', icon: <FaReact color="#0ea5e9"/>, build: 'npm run build', outputDir: 'build' },
  { id: 'Vite', name: 'Vite', description: 'Vite-based application', icon: <img src="https://vitejs.dev/logo.svg" alt="Vite Logo" width="20" />, build: 'npm run build', outputDir: 'dist' },
  { id: 'Next.js', name: 'Next.js', description: 'Full-stack Next.js app', icon: <SiNextdotjs color="#1f2937"/>, build: 'npm run build', outputDir: '.next' },
  { id: 'Docker', name: 'Docker', description: 'Containerized application', icon: <FaDocker color="#3b82f6"/>, build: '', outputDir: '' },
];
const getDefaultsForType = (type: string) => projectTypes.find(p => p.id === type) || projectTypes[0];

// --- Styled Components ---
const spin = keyframes`from {transform: rotate(0deg);} to {transform: rotate(360deg);}`;
const Wrapper = styled.div` width: 100%; max-width: 800px; margin: 0 auto; font-family: 'Inter', sans-serif; `;
const Header = styled.div` margin-bottom: 24px; h2 { font-size: 1.75rem; font-weight: 600; color: #1f2937; margin: 0 0 8px 0; } p { font-size: 1rem; color: #6b7280; margin: 0; } `;
const Card = styled.div` background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px; box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05); margin-bottom: 24px; `;
const CardHeader = styled.div` display: flex; align-items: center; gap: 12px; margin-bottom: 8px; h3 { font-size: 1.125rem; font-weight: 500; color: #111827; margin: 0; } `;
const AutoDetectionCard = styled(Card)` background-color: #f0fdf4; border-color: #bbf7d0; `;
const DetectionContent = styled.div` display: flex; align-items: center; gap: 16px; margin-top: 16px; svg, img { color: #16a34a; font-size: 24px; } div { p { font-size: 1rem; font-weight: 500; color: #14532d; margin: 0 0 4px 0; } span { font-size: 0.875rem; color: #166534; } } `;
const Badge = styled.span` font-size: 0.75rem; font-weight: 500; padding: 2px 8px; border-radius: 12px; color: #059669; background-color: #d1fae5; border: 1px solid #a7f3d0; margin-left: 8px; `;
const ProjectTypeGrid = styled.div` display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 16px; `;
const ProjectTypeButton = styled.button<{ selected: boolean }>` background-color: white; border: 1px solid ${props => props.selected ? '#2563eb' : '#e5e7eb'}; border-radius: 8px; padding: 16px; text-align: left; cursor: pointer; transition: all 0.2s; box-shadow: ${props => props.selected ? '0 0 0 3px rgba(59, 130, 246, 0.4)' : 'none'}; &:hover { border-color: ${props => props.selected ? '#2563eb' : '#d1d5db'}; } div { display: flex; align-items: center; gap: 12px; font-weight: 500; font-size: 1rem; } p { font-size: 0.875rem; color: #6b7280; margin: 4px 0 0 0; } `;
const EnvGrid = styled.div` display: grid; grid-template-columns: 1fr 1fr auto; gap: 12px; align-items: center; margin-bottom: 12px; `;
const EnvHeader = styled.div` font-size: 0.75rem; font-weight: 500; color: #6b7280; `;
const StyledInput = styled.input` width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 1rem; `;
const FormLabel = styled.label` display: block; font-size: 0.875rem; font-weight: 500; color: #374151; margin-bottom: 8px; `;
const DeleteButton = styled.button` background: none; border: none; color: #9ca3af; cursor: pointer; padding: 8px; &:hover { color: #ef4444; } `;
const AddButton = styled.button` width: 100%; margin-top: 8px; padding: 10px 12px; border: 1px dashed #d1d5db; border-radius: 6px; background-color: #f9fafb; color: #4b5563; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; &:hover { background-color: #f3f4f6; } `;
const ToggleSwitch = styled.button<{ $enabled: boolean }>` position: relative; display: inline-flex; height: 24px; width: 44px; flex-shrink: 0; border: 2px solid transparent; border-radius: 9999px; cursor: pointer; background-color: ${props => props.$enabled ? '#2563eb' : '#d1d5db'}; span { pointer-events: none; display: inline-block; height: 20px; width: 20px; border-radius: 9999px; background-color: white; transform: ${props => props.$enabled ? 'translateX(20px)' : 'translateX(0px)'}; transition: transform 0.2s ease-in-out; } `;
const SummaryBox = styled.div` background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 16px; ul { list-style: disc; padding-left: 20px; } li { margin-bottom: 4px; color: #1e40af; } `;
const FooterNav = styled.div` display: flex; justify-content: space-between; align-items: center; margin-top: 32px; `;
const NavButton = styled.button` padding: 10px 16px; border-radius: 6px; font-weight: 500; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; `;
const BackButton = styled(NavButton)` background-color: white; border: 1px solid #d1d5db; color: #374151; &:hover { background-color: #f9fafb; } `;
const DeployButton = styled(NavButton)` background-color: #2563eb; border: 1px solid #2563eb; color: white; &:hover { background-color: #1d4ed8; } &:disabled { background-color: #9ca3af; border-color: #9ca3af; cursor: not-allowed; } `;
const ErrorMessage = styled.div` color: #be123c; background-color: #ffe4e6; border: 1px solid #fecdd3; padding: 12px; border-radius: 6px; margin-top: 24px; text-align: center; font-size: 0.875rem; `;


const AppSettingsStep: React.FC<AppSettingsStepProps> = ({ detectedType, onSaveAndDeploy, onBack }) => {
  const [settings, setSettings] = useState<AppSettings>({
    projectType: detectedType,
    buildCommand: getDefaultsForType(detectedType).build,
    outputDir: getDefaultsForType(detectedType).outputDir,
    envVariables: [],
    autoDeploy: true,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const defaults = getDefaultsForType(settings.projectType);
    setSettings(s => ({ ...s, buildCommand: defaults.build, outputDir: defaults.outputDir }));
  }, [settings.projectType]);

  const handleSettingsChange = (field: keyof AppSettings, value: any) => setSettings(prev => ({ ...prev, [field]: value }));
  const handleAddVariable = () => handleSettingsChange('envVariables', [...settings.envVariables, { id: Date.now(), name: '', value: '' }]);
  const handleRemoveVariable = (id: number) => handleSettingsChange('envVariables', settings.envVariables.filter(v => v.id !== id));
  const handleVariableChange = (id: number, field: 'name' | 'value', value: string) => {
    handleSettingsChange('envVariables', settings.envVariables.map(v => (v.id === id ? { ...v, [field]: value } : v)));
  };

  const handleDeploy = async () => {
    setIsSaving(true);
    setError(null);
    const finalSettings = { ...settings, envVariables: settings.envVariables.filter(v => v.name.trim() !== '') };
    const result = await onSaveAndDeploy(finalSettings);
    if (!result.success) {
      setError(result.message || 'Failed to save settings. Please try again.');
      setIsSaving(false);
    }
  };
  
  const detectedProjectIcon = projectTypes.find(p => p.id === detectedType)?.icon || <FiSettings/>;
  const currentProjectName = projectTypes.find(p => p.id === settings.projectType)?.name || settings.projectType;

  return (
    <Wrapper>
      <Header><h2>Deployment Configuration</h2><p>Configure your deployment settings and environment variables.</p></Header>
      
      <AutoDetectionCard>
        <CardHeader><FiCheckCircle size={20} style={{color: '#16a34a'}}/><h3>Project Auto-Detection</h3></CardHeader>
        <p style={{ marginTop: '-4px', fontSize: '0.875rem', color: '#166534' }}>We've analyzed your repository and detected the following project type:</p>
        <DetectionContent>{detectedProjectIcon}<div><p>{detectedType} Application<Badge>Auto-detected</Badge></p><span>Based on package.json and project structure analysis</span></div></DetectionContent>
      </AutoDetectionCard>

      <Card>
        <CardHeader><FiSettings size={20}/><h3>Project Type</h3></CardHeader>
        <p style={{ marginTop: '-4px', fontSize: '0.875rem', color: '#6b7280' }}>Select the framework for your project to apply optimized settings.</p>
        <ProjectTypeGrid>{projectTypes.map(pt => (<ProjectTypeButton key={pt.id} selected={settings.projectType === pt.id} onClick={() => handleSettingsChange('projectType', pt.id)}><div>{pt.icon} {pt.name}</div><p>{pt.description}</p></ProjectTypeButton>))}</ProjectTypeGrid>
      </Card>
      
      <Card>
          <CardHeader><FiTerminal size={20}/> <h3>Build & Run Settings</h3></CardHeader>
          <p style={{ marginTop: '-4px', marginBottom: '16px', fontSize: '0.875rem', color: '#6b7280' }}>
              We've suggested these settings based on your project type. You can override them if needed.
          </p>
          <div style={{display: 'grid', gap: '16px', gridTemplateColumns: '1fr 1fr'}}>
              <div>
                  <FormLabel htmlFor="buildCommand">Build Command</FormLabel>
                  <StyledInput id="buildCommand" type="text" value={settings.buildCommand} onChange={(e) => handleSettingsChange('buildCommand', e.target.value)} placeholder="e.g. npm run build"/>
              </div>
              <div>
                  <FormLabel htmlFor="outputDir">Output Directory</FormLabel>
                  <StyledInput id="outputDir" type="text" value={settings.outputDir} onChange={(e) => handleSettingsChange('outputDir', e.target.value)} placeholder="e.g. build, dist, or .next"/>
              </div>
          </div>
      </Card>
      
      <Card>
        <CardHeader><FiTerminal size={20}/><h3>Environment Variables</h3></CardHeader>
        <p style={{ marginTop: '-4px', marginBottom: '16px', fontSize: '0.875rem', color: '#6b7280' }}>Configure environment variables for your deployment</p>
        <div style={{ paddingBottom: '8px' }}>
          <EnvGrid><EnvHeader>Variable Name</EnvHeader><EnvHeader>Value</EnvHeader><div></div></EnvGrid>
        </div>
        {settings.envVariables.map(v => (<EnvGrid key={v.id}><StyledInput type="text" placeholder="e.g. DATABASE_URL" value={v.name} onChange={e => handleVariableChange(v.id, 'name', e.target.value)} /><StyledInput type="text" placeholder="e.g. postgres://..." value={v.value} onChange={e => handleVariableChange(v.id, 'value', e.target.value)} /><DeleteButton onClick={() => handleRemoveVariable(v.id)}><FiTrash2 size={16}/></DeleteButton></EnvGrid>))}
        <AddButton onClick={handleAddVariable}><FiPlus size={16}/> Add Environment Variable</AddButton>
      </Card>
      
      <Card>
        <CardHeader><FiGitPullRequest size={20}/><h3>Deployment Options</h3></CardHeader>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                <FiZap style={{color: '#f59e0b', fontSize: '20px'}}/>
                <div>
                    <p style={{fontWeight: 500, margin: 0, color: '#374151'}}>Auto-deploy on GitHub Push</p>
                    <span style={{fontSize: '0.875rem', color: '#6b7280'}}>Automatically redeploy when you push to the selected branch</span>
                </div>
            </div>
            <ToggleSwitch $enabled={settings.autoDeploy} onClick={() => handleSettingsChange('autoDeploy', !settings.autoDeploy)}><span/></ToggleSwitch>
        </div>
      </Card>

      <Card>
        <CardHeader><FiCheckCircle size={20}/><h3>Configuration Summary:</h3></CardHeader>
        <SummaryBox>
            <ul>
                <li>Project Type: <strong>{currentProjectName}</strong></li>
                <li>Build Command: <strong>{settings.buildCommand}</strong></li>
                <li>Output Directory: <strong>{settings.outputDir}</strong></li>
                <li>Environment Variables: <strong>{settings.envVariables.filter(v => v.name).length} configured</strong></li>
                <li>Auto-deploy: <strong>{settings.autoDeploy ? 'Enabled' : 'Disabled'}</strong></li>
            </ul>
        </SummaryBox>
      </Card>

      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <FooterNav>
        <BackButton onClick={onBack} disabled={isSaving}><FiArrowLeft/> Back to AWS Setup</BackButton>
        <DeployButton onClick={handleDeploy} disabled={isSaving}>
            {isSaving ? <FiLoader style={{animation: 'spin 1s linear infinite'}}/> : <FaRocket/>}
            {isSaving ? 'Deploying...' : 'Deploy Now'}
        </DeployButton>
      </FooterNav>
    </Wrapper>
  );
};

export default AppSettingsStep;