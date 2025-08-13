import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { FiLoader } from 'react-icons/fi';

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 16px;
  font-family: 'Inter', sans-serif;
  color: #4b5563;
`;

const LoaderIcon = styled(FiLoader)`
  animation: ${spin} 1.5s linear infinite;
  font-size: 2rem;
`;

const GitHubCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get('code');

    if (code) {
      // Send the code to our serverless function
      fetch('/api/github/callback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      })
      .then(res => {
        if (!res.ok) {
            throw new Error('Failed to exchange code for token.');
        }
        return res.json();
      })
      .then(data => {
        // Store the access token and user info securely
        // For now, we'll use localStorage. A Context is better for production.
        localStorage.setItem('github_access_token', data.accessToken);
        localStorage.setItem('github_user', JSON.stringify(data.user));

        // Redirect back to the deployment flow
        navigate('/deploy/new');
      })
      .catch(err => {
        console.error(err);
        setError('Authentication failed. Please try again.');
      });
    } else {
        setError('No authorization code found. Please try connecting again.');
    }
  }, [searchParams, navigate]);

  if (error) {
    return (
        <Wrapper>
            <p style={{ color: '#ef4444' }}>{error}</p>
            <button onClick={() => navigate('/deploy/new')}>Go Back</button>
        </Wrapper>
    );
  }

  return (
    <Wrapper>
      <LoaderIcon />
      <p>Authenticating with GitHub...</p>
    </Wrapper>
  );
};

export default GitHubCallbackPage;