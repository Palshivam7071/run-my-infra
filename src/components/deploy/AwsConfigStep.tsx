//
// 📂 src/components/deploy/AwsConfigStep.tsx
// -------------------------------------------
//
// Welcome, new developer!
//
// This file defines the "AWS Configuration" step in the deployment wizard.
// Its main purpose is to securely collect AWS credentials (Access Key, Secret Key, and Region)
// from the user.
//
// --- How It Works ---
//
// 1.  **Props**: This component is controlled by its parent (`DeploymentFlowPage.tsx`).
//     - `onValidate`: A function passed from the parent. When the user clicks "Next",
//       this component calls `onValidate` with the credentials. The parent is responsible
//       for talking to the backend to check if the credentials are valid.
//     - `onConfigured`: If validation is successful, this function is called to save the
//       credentials in the parent's state and move to the next step.
//     - `onBack`: A function to go back to the previous step (GitHub selection).
//     - `helpLinks`: An object containing URLs for help documentation, making them easy to manage.
//
// 2.  **State Management**:
//     - `useState` is used to manage the form inputs (access key, secret key, region).
//     - `isSecretVisible` tracks whether the secret key should be shown as plain text.
//     - `validation` keeps track of the API call state ('idle', 'validating', 'error').
//
// 3.  **Data**:
//     - The list of available AWS regions is stored in a constant array `awsRegions`
//       at the top of this file for easy modification.
//
// 4.  **Styling**:
//     - All styling is done using `styled-components`, a popular CSS-in-JS library.
//       Each styled component is a React component with its CSS defined directly here.
//
import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
// MODIFIED: Removed FiLink2 as it is no longer used.
import { FiShield, FiLock, FiEye, FiEyeOff, FiChevronDown, FiArrowLeft, FiLoader } from 'react-icons/fi';

// --- Type Definitions ---
// These interfaces define the "shape" of data used in this component.
// Exporting them allows other files (like the parent page) to use the same types,
// preventing bugs and ensuring type safety.

export interface AwsCredentials {
  accessKeyId: string;
  secretAccessKey: string;
  region: string;
}

export interface AwsConfigStepProps {
  helpLinks: {
    credentials: string;
  };
  onValidate: (credentials: AwsCredentials) => Promise<{ success: boolean; message: string }>;
  onConfigured: (credentials: AwsCredentials) => void;
  onBack: () => void;
}

type ValidationStatus = 'idle' | 'validating' | 'success' | 'error';
interface ValidationState {
  status: ValidationStatus;
  message: string;
}

// --- Static Data ---
// A list of common AWS regions. This can be updated or fetched from an API.
const awsRegions = [
  { value: 'us-east-1', label: 'US East (N. Virginia) us-east-1' },
  { value: 'us-east-2', label: 'US East (Ohio) us-east-2' },
  { value: 'us-west-1', label: 'US West (N. California) us-west-1' },
  { value: 'us-west-2', label: 'US West (Oregon) us-west-2' },
  { value: 'eu-west-1', label: 'Europe (Ireland) eu-west-1' },
  { value: 'eu-central-1', label: 'Europe (Frankfurt) eu-central-1' },
  { value: 'ap-southeast-1', label: 'Asia Pacific (Singapore) ap-southeast-1' },
  { value: 'ap-southeast-2', label: 'Asia Pacific (Sydney) ap-southeast-2' },
  { value: 'ap-northeast-1', label: 'Asia Pacific (Tokyo) ap-northeast-1' },
];

// --- Styled Components ---
// Each of these is a reusable React component with its own styles.

const spin = keyframes`from {transform: rotate(0deg);} to {transform: rotate(360deg);}`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  font-family: 'Inter', sans-serif;
`;

const Header = styled.div`
  margin-bottom: 24px;
  h2 {
    font-size: 1.75rem; /* ~28px */
    font-weight: 600;
    color: #1f2937; /* gray-800 */
    margin: 0 0 8px 0;
  }
  p {
    font-size: 1rem; /* 16px */
    color: #6b7280; /* gray-500 */
    margin: 0;
  }
`;

const InfoBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  background-color: #eff6ff; /* blue-50 */
  border: 1px solid #bfdbfe; /* blue-200 */
  color: #1e3a8a; /* blue-800 */

  svg {
    flex-shrink: 0;
    margin-top: 3px;
    color: #3b82f6; /* blue-500 */
  }
`;

const Card = styled.div`
  background-color: #ffffff;
  border: 1px solid #e5e7eb; /* gray-200 */
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  h3 {
    font-size: 1.125rem; /* 18px */
    font-weight: 500;
    color: #111827; /* gray-900 */
    margin: 0;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 24px;
`;

const FormGroup = styled.div`
  label {
    display: block;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    color: #374151; /* gray-700 */
    margin-bottom: 8px;
  }
  p {
    font-size: 0.875rem; /* 14px */
    color: #6b7280; /* gray-500 */
    margin-top: 8px;
  }
`;

const InputWrapper = styled.div`
  position: relative;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db; /* gray-300 */
  border-radius: 6px;
  background-color: white;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
  &:focus {
    outline: none;
    border-color: #2563eb; /* blue-600 */
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.4);
  }
`;

const SelectWrapper = styled(InputWrapper)``;

const StyledSelect = styled.select`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: white;
  appearance: none;
  cursor: pointer;
  font-size: 1rem;
  &:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.4);
  }
`;

const SelectIcon = styled(FiChevronDown)`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  pointer-events: none;
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  padding: 4px;
`;

const HelpLink = styled.a`
  color: #2563eb; /* blue-600 */
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  &:hover {
    text-decoration: underline;
  }
`;

const FooterNav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 32px;
`;

const NavButton = styled.button`
  padding: 10px 16px;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
  min-width: 120px;
`;

const BackButton = styled(NavButton)`
  background-color: white;
  border: 1px solid #d1d5db;
  color: #374151;
  &:hover { background-color: #f9fafb; }
`;

const NextButton = styled(NavButton)`
  background-color: #2563eb;
  border: 1px solid #2563eb;
  color: white;
  &:hover { background-color: #1d4ed8; }
  &:disabled {
    background-color: #e5e7eb;
    border-color: #e5e7eb;
    color: #9ca3af;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  color: #be123c; /* rose-700 */
  background-color: #ffe4e6; /* rose-100 */
  border: 1px solid #fecdd3; /* rose-200 */
  padding: 12px;
  border-radius: 6px;
  margin-top: 16px;
  font-size: 0.875rem;
`;

// --- React Component ---
const AwsConfigStep: React.FC<AwsConfigStepProps> = ({ onConfigured, onBack, onValidate, helpLinks }) => {
  const [credentials, setCredentials] = useState<AwsCredentials>({
    accessKeyId: '',
    secretAccessKey: '',
    region: 'us-west-1', // Default to a common region
  });
  const [isSecretVisible, setIsSecretVisible] = useState(false);
  const [validation, setValidation] = useState<ValidationState>({ status: 'idle', message: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
    if (validation.status !== 'idle') {
      setValidation({ status: 'idle', message: '' });
    }
  };

  const isFormComplete = credentials.accessKeyId.trim() !== '' &&
                         credentials.secretAccessKey.trim() !== '' &&
                         credentials.region !== '';

  const handleValidateAndNext = async () => {
    if (!isFormComplete) return;
    setValidation({ status: 'validating', message: '' });
    const result = await onValidate(credentials);
    if (result.success) {
      setValidation({ status: 'success', message: result.message });
      setTimeout(() => onConfigured(credentials), 500);
    } else {
      setValidation({ status: 'error', message: result.message || 'Invalid credentials or permissions.' });
    }
  };

  return (
    <Wrapper>
      <Header>
        <h2>AWS Configuration</h2>
        <p>Securely connect your AWS account to enable seamless deployments to your cloud infrastructure.</p>
      </Header>
      
      <InfoBox>
        <FiShield size={20} />
        <div>
          <strong>Your credentials are secure:</strong> All AWS keys are encrypted and stored safely. We never log or expose your credentials in any deployment logs.
        </div>
      </InfoBox>

      <Card>
        <CardHeader>
          <FiLock />
          <h3>AWS Credentials</h3>
        </CardHeader>
        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
          Enter your AWS access credentials. You can find these in your AWS IAM console.
        </p>
        {/* MODIFIED: Replaced the FiLink2 icon with the chain emoji for perfect accuracy. */}
        <HelpLink href={helpLinks.credentials} target="_blank" rel="noopener noreferrer">
          <span role="img" aria-label="chain link emoji">🔗</span>
          Don't know how to get these? Learn how to create AWS credentials
        </HelpLink>

        <Form onSubmit={(e) => { e.preventDefault(); handleValidateAndNext(); }}>
          <FormGroup>
            <label htmlFor="accessKeyId">AWS Access Key ID</label>
            <StyledInput 
              id="accessKeyId"
              name="accessKeyId"
              type="text"
              value={credentials.accessKeyId}
              onChange={handleInputChange}
              placeholder="AKIAIOSFODNN7EXAMPLE"
            />
            <p>Your AWS access key ID (starts with AKIA...)</p>
          </FormGroup>

          <FormGroup>
            <label htmlFor="secretAccessKey">AWS Secret Access Key</label>
            <InputWrapper>
              <StyledInput 
                id="secretAccessKey"
                name="secretAccessKey"
                type={isSecretVisible ? 'text' : 'password'}
                value={credentials.secretAccessKey}
                onChange={handleInputChange}
                placeholder="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
              />
              <PasswordToggle type="button" onClick={() => setIsSecretVisible(!isSecretVisible)}>
                {isSecretVisible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </PasswordToggle>
            </InputWrapper>
            <p>Your AWS secret access key (keep this secure)</p>
          </FormGroup>

          <FormGroup>
            <label htmlFor="region">AWS Region</label>
            <SelectWrapper>
              <StyledSelect 
                id="region" 
                name="region" 
                value={credentials.region} 
                onChange={handleInputChange}
              >
                <option value="" disabled>Select your deployment region...</option>
                {awsRegions.map(region => (
                  <option key={region.value} value={region.value}>{region.label}</option>
                ))}
              </StyledSelect>
              <SelectIcon />
            </SelectWrapper>
          </FormGroup>

          {validation.status === 'error' && (
              <ErrorMessage>{validation.message}</ErrorMessage>
          )}
        </Form>
      </Card>
      
      <FooterNav>
        <BackButton onClick={onBack} disabled={validation.status === 'validating'}>
          <FiArrowLeft /> Back
        </BackButton>
        <NextButton onClick={handleValidateAndNext} disabled={!isFormComplete || validation.status === 'validating'}>
          {validation.status === 'validating' ? (
            <FiLoader style={{ animation: 'spin 1s linear infinite' }} />
          ) : (
            'Next: App Settings'
          )}
        </NextButton>
      </FooterNav>
    </Wrapper>
  );
};

export default AwsConfigStep;