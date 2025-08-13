import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaGithub } from 'react-icons/fa';
import { FiCheck, FiChevronDown, FiArrowLeft, FiLoader } from 'react-icons/fi';

// --- Type Definitions ---
export interface RepoSelection {
  repository: string;
  branch: string;
}

export interface ConnectGitHubStepProps {
  onRepoSelect: (selection: RepoSelection | null) => void;
  onNext: () => void;
  onBackToDashboard: () => void;
}

interface GitHubUser {
  login: string;
}
interface GitHubRepo {
  name: string;
  full_name: string;
  private: boolean;
  language: string | null;
}
interface GitHubBranch {
  name: string;
}

// --- Styled Components ---
const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;
const Wrapper = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  font-family: 'Inter', sans-serif;
`;
const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
`;
const HeaderText = styled.div`
  h2 { font-size: 1.75rem; font-weight: 600; color: #1f2937; margin: 0 0 8px 0; }
  p { font-size: 1rem; color: #6b7280; margin: 0; max-width: 600px; }
`;
const ThemeIcon = styled.div`
  color: #6b7280;
  cursor: pointer;
`;
const MainCard = styled.div`
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px 0 rgba(0,0,0,0.06);
`;
const CardSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;
const IconWrapper = styled.div<{ $success?: boolean }>`
  width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  background-color: ${props => props.$success ? '#dcfce7' : '#f3f4f6'};
  color: ${props => props.$success ? '#16a34a' : '#4b5563'};
  position: relative;
`;
const SuccessCheck = styled.div`
  position: absolute; bottom: -2px; right: -2px; background-color: #22c55e; color: white; border-radius: 50%;
  width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; border: 2px solid white;
`;
const CardText = styled.div`
  h3 { font-size: 1rem; font-weight: 500; color: #111827; margin: 0; }
  p { font-size: 0.875rem; color: #6b7280; margin: 2px 0 0 0; }
`;
const ConnectButton = styled.button`
  margin-top: 24px; padding: 10px 16px; background-color: #2563eb; color: white; border: none; border-radius: 6px; font-weight: 500;
  cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background-color 0.2s;
  &:hover { background-color: #1d4ed8; }
  &:disabled { background-color: #9ca3af; cursor: not-allowed; }
`;
const Divider = styled.hr`
  border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;
`;
const SelectionGroup = styled.div`
  margin-bottom: 16px;
  label { display: block; font-size: 0.875rem; font-weight: 500; color: #374151; margin-bottom: 8px; }
`;
const SelectWrapper = styled.div`
  position: relative; display: flex; align-items: center; gap: 8px;
`;
const StyledSelect = styled.select`
  width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 6px; background-color: white;
  appearance: none; -webkit-appearance: none; cursor: pointer; font-size: 1rem;
`;
const SelectIcon = styled(FiChevronDown)`
  position: absolute; right: 12px; color: #6b7280; pointer-events: none;
`;
const Badge = styled.span<{ type: 'private' | 'type' }>`
  font-size: 0.75rem; font-weight: 500; padding: 2px 8px; border-radius: 12px;
  color: ${props => props.type === 'private' ? '#374151' : '#059669'};
  background-color: ${props => props.type === 'private' ? '#f3f4f6' : '#d1fae5'};
  border: 1px solid ${props => props.type === 'private' ? '#e5e7eb' : '#a7f3d0'};
`;
const FooterNav = styled.div`
  display: flex; justify-content: space-between; align-items: center; margin-top: 32px;
`;
const BackButton = styled.button`
  padding: 10px 16px; background-color: white; border: 1px solid #d1d5db; border-radius: 6px; font-weight: 500;
  color: #374151; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background-color 0.2s;
  &:hover { background-color: #f9fafb; }
`;
const NextButton = styled(ConnectButton)`
  margin-top: 0;
`;
const Loader = styled(FiLoader)`
  animation: ${spin} 1.5s linear infinite;
`;

// --- The Component ---
const ConnectGitHubStep: React.FC<ConnectGitHubStepProps> = ({ onRepoSelect, onNext, onBackToDashboard }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [branches, setBranches] = useState<GitHubBranch[]>([]);
  const [isLoading, setIsLoading] = useState({ token: true, repos: false, branches: false });
  const [error, setError] = useState<string | null>(null);
  const [selectedRepoFullName, setSelectedRepoFullName] = useState<string>('');
  const [selectedBranch, setSelectedBranch] = useState<string>('');

  useEffect(() => {
    const token = localStorage.getItem('github_access_token');
    const userJson = localStorage.getItem('github_user');
    if (token && userJson) {
      setAccessToken(token);
      setGithubUser(JSON.parse(userJson));
    }
    setIsLoading(prev => ({ ...prev, token: false }));
  }, []);

  useEffect(() => {
    if (!accessToken) return;
    setIsLoading(prev => ({ ...prev, repos: true }));
    setError(null);
    fetch('https://api.github.com/user/repos?sort=updated&per_page=100', { headers: { Authorization: `token ${accessToken}` } })
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setRepos(data); else throw new Error(data.message || "Failed to fetch repositories."); })
      .catch(err => setError(err.message))
      .finally(() => setIsLoading(prev => ({ ...prev, repos: false })));
  }, [accessToken]);
  
  const handleRepoChange = useCallback((repoFullName: string) => {
    setSelectedRepoFullName(repoFullName);
    setBranches([]);
    setSelectedBranch('');
    if (!repoFullName || !accessToken) return;

    setIsLoading(prev => ({ ...prev, branches: true }));
    setError(null);
    fetch(`https://api.github.com/repos/${repoFullName}/branches`, { headers: { Authorization: `token ${accessToken}` } })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setBranches(data);
          if (data.length > 0) setSelectedBranch(data[0].name);
        } else {
          throw new Error(data.message || "Failed to fetch branches.");
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setIsLoading(prev => ({ ...prev, branches: false })));
  }, [accessToken]);

  useEffect(() => {
  if (selectedRepoFullName && selectedBranch) {
    // Send the full "owner/repo" so the backend can clone correctly.
    onRepoSelect({ repository: selectedRepoFullName, branch: selectedBranch });
  } else {
    onRepoSelect(null);
  }
}, [selectedRepoFullName, selectedBranch, onRepoSelect]);

  const handleConnect = () => {
    setIsLoading(prev => ({...prev, token: true}));
    const githubAuthUrl = 'https://github.com/login/oauth/authorize';
    const clientId = process.env.REACT_APP_GITHUB_CLIENT_ID;
    const scope = 'repo user';
    window.location.href = `${githubAuthUrl}?client_id=${clientId}&scope=${scope}`;
  };

  const selectedRepoDetails = repos.find(r => r.full_name === selectedRepoFullName);
  const isNextDisabled = !selectedRepoFullName || !selectedBranch || isLoading.repos || isLoading.branches;

  return (
    <Wrapper>
      <Header>
        <HeaderText>
          <h2>Connect Your GitHub Repository</h2>
          <p>Select the repository and branch you'd like to deploy. We'll automatically detect your project type and configure the optimal deployment settings.</p>
        </HeaderText>
        <ThemeIcon>☀️</ThemeIcon>
      </Header>
      <MainCard>
        {!accessToken ? (
          <>
            <CardSection><IconWrapper><FaGithub size={20} /></IconWrapper><CardText><h3>GitHub Connection</h3><p>Connect your GitHub account to continue</p></CardText></CardSection>
            <ConnectButton onClick={handleConnect} disabled={isLoading.token}>
  {isLoading.token && <Loader />}
  {isLoading.token ? 'Connecting…' : 'Connect GitHub'}
</ConnectButton>

          </>
        ) : (
          <>
            <CardSection>
                <IconWrapper $success><FaGithub size={20} /><SuccessCheck><FiCheck size={12} /></SuccessCheck></IconWrapper>
                <CardText><h3>GitHub Connection</h3><p>Successfully connected as <strong>{githubUser?.login}</strong></p></CardText>
            </CardSection>
            <Divider />
            {isLoading.repos && !repos.length && <p>Loading repositories...</p>}
            {error && <p style={{color: 'red'}}>{error}</p>}
            {repos.length > 0 && (
              <>
                <SelectionGroup>
                    <label>Select Repository</label>
                    <SelectWrapper>
                        <StyledSelect value={selectedRepoFullName} onChange={e => handleRepoChange(e.target.value)} disabled={isLoading.repos}>
                            <option value="" disabled>Select a repository...</option>
                            {repos.map(repo => (<option key={repo.full_name} value={repo.full_name}>{repo.full_name}</option>))}
                        </StyledSelect>
                        <SelectIcon />
                        {selectedRepoDetails && (<><Badge type="private">{selectedRepoDetails.private ? 'Private' : 'Public'}</Badge>{selectedRepoDetails.language && <Badge type="type">{selectedRepoDetails.language}</Badge>}</>)}
                    </SelectWrapper>
                </SelectionGroup>
                <SelectionGroup>
                    <label>Select Branch</label>
                    <SelectWrapper>
                        <StyledSelect value={selectedBranch} onChange={e => setSelectedBranch(e.target.value)} disabled={!selectedRepoFullName || isLoading.branches}>
                            <option value="" disabled>{isLoading.branches ? 'Loading...' : 'Select a branch...'}</option>
                            {branches.map(branch => (<option key={branch.name} value={branch.name}>{branch.name}</option>))}
                        </StyledSelect>
                        <SelectIcon />
                    </SelectWrapper>
                </SelectionGroup>
              </>
            )}
          </>
        )}
      </MainCard>
      <FooterNav>
        <BackButton onClick={onBackToDashboard}><FiArrowLeft /> Back to Dashboard</BackButton>
        <NextButton onClick={onNext} disabled={isNextDisabled}>Next: AWS Setup &rarr;</NextButton>
      </FooterNav>
    </Wrapper>
  );
};

export default ConnectGitHubStep;