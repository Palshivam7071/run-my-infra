import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { FiLoader } from 'react-icons/fi';

// --- Keyframe Animations ---

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

// --- Styled Components ---

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 80vh; /* Ensure it takes up vertical space */
  text-align: center;
  font-family: 'Inter', sans-serif;
`;

const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #eff6ff; /* blue-100 */
  color: #2563eb; /* blue-600 */
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 9999px;
  border: 1px solid #bfdbfe; /* blue-200 */
  margin-bottom: 48px;
`;

const LoaderIcon = styled(FiLoader)`
  animation: ${spin} 1.5s linear infinite;
`;

const Illustration = styled.img`
  max-width: 300px;
  width: 100%;
  height: auto;
  margin-bottom: 24px;
  animation: ${float} 3s ease-in-out infinite;
`;

const StatusText = styled.p`
  font-size: 1rem;
  color: #6b7280; /* gray-500 */
  margin: 0;
`;

// --- REACT COMPONENT ---
const DeployingStep: React.FC = () => {
    const [text, setText] = useState('Setting up your application environment');

    // Effect to create a "..." animation for the text
    useEffect(() => {
        const messages = [
            "Setting up your application environment...",
            "Provisioning infrastructure on AWS...",
            "Installing dependencies...",
            "Building your application...",
            "Finalizing deployment..."
        ];

        let messageIndex = 0;
        const interval = setInterval(() => {
            messageIndex = (messageIndex + 1) % messages.length;
            setText(messages[messageIndex]);
        }, 2500); // Change message every 2.5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <Wrapper>
            <StatusPill>
                <LoaderIcon />
                <span>Deploying app</span>
            </StatusPill>
            
            {/* The illustration. Update the path if it's different. */}
            <Illustration 
                src="/assets/rocket2.png" 
                alt="Rocket launching" 
            />

            <StatusText>{text}</StatusText>
        </Wrapper>
    );
};

export default DeployingStep;