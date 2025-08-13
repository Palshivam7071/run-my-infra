import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { signInWithGoogle, signInWithGithub } from '../utils/auth'; // adjust if in /runmyinfra path


// A minimal theme object to match the design.
// You can integrate this with your existing theme.
const theme = {
  colors: {
    white: '#FFFFFF',
    text: '#111827',
    textSecondary: '#6B7280',
    border: '#D1D5DB',
    buttonBlue: '#3B82F6',
    buttonBlueHover: '#2563EB',
    gray: {
      50: '#F9FAFB',
    },
  },
  fontSizes: {
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    '4xl': '2.25rem',
  },
  fontWeights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  space: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
  },
  radii: {
    md: '0.375rem',
  },
};

// Main container for the split-screen layout
const PageContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
  background-color: ${theme.colors.white};

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

// Left side: The form
const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: ${theme.space[8]};
`;

const FormContent = styled.div`
  width: 100%;
  max-width: 420px;
`;

// Right side: The image
const ImageContainer = styled.div`
  background-image: url('/assets/chris-lee-70l1tDAI6rM-unsplash%201.png');
  background-size: 80% 100%; /* stretch slightly beyond container width */
  background-repeat: no-repeat;
  background-position: left center;

  @media (max-width: 1024px) {
    display: none;
  }
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.space[3]};
  margin-bottom: ${theme.space[10]};
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.text};

  svg {
    color: ${theme.colors.buttonBlue};
  }
`;

const Title = styled.h1`
  font-size: ${theme.fontSizes['4xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.text};
  margin-bottom: ${theme.space[2]};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.md};
    font-weight: ${theme.fontWeights.medium}; // <-- added this

  color: ${theme.colors.textSecondary};
  margin-bottom: ${theme.space[8]};
`;

const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[5]};
`;

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[2]};
`;

const Label = styled.label`
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.text};
`;

const PasswordHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ForgotPasswordLink = styled(Link)`
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.buttonBlue};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Input = styled.input`
  padding: ${theme.space[2]} ${theme.space[3]};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.md};
  width: 100%;

  &::placeholder {
    color: ${theme.colors.textSecondary};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.buttonBlue};
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
  }
`;

const OptionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.space[2]};
`;

const Checkbox = styled.input.attrs({ type: 'checkbox' })`
  width: 16px;
  height: 16px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
`;

const CheckboxLabel = styled.label`
  font-size: ${theme.fontSizes.sm};
    font-weight: ${theme.fontWeights.medium}; // <-- added this

  color: ${theme.colors.textSecondary};
  cursor: pointer;
`;

const LoginButton = styled.button`
  width: 100%;
  padding: ${theme.space[3]} 0;
  background-color: ${theme.colors.buttonBlue};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.md};
  font-weight: ${theme.fontWeights.semibold};
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: ${theme.space[2]};

  &:hover {
    background-color: ${theme.colors.buttonBlueHover};
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  text-align: center;
  margin: ${theme.space[6]} 0;
  color: ${theme.colors.textSecondary};
  font-size: ${theme.fontSizes.sm};

  &::before,
  &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid ${theme.colors.border};
  }

  &:not(:empty)::before {
    margin-right: .5em;
  }

  &:not(:empty)::after {
    margin-left: .5em;
  }
`;

const SocialButtonsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.space[4]};
`;

const SocialButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${theme.space[2]};
  padding: ${theme.space[2]} ${theme.space[3]};
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.text};
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${theme.colors.gray[50]};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const SignUpPrompt = styled.p`
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.text};
  text-align: center;
  margin-top: ${theme.space[8]};
  
  a {
    color: ${theme.colors.buttonBlue};
    font-weight: ${theme.fontWeights.semibold};
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

// I've removed the business logic (useState, handlers) to keep the code focused on UI.
// You can easily add your original logic back into this new structure.
const LoginPage = () => {
  const navigate = useNavigate();
  const handleGoogleSignIn = async () => {
  try {
    const user = await signInWithGoogle();
    console.log('Google user:', user);
    // Set auth flag to true on success
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/dashboard'); // redirect after login
  } catch (err) {
    console.error('Google sign-in failed:', err);
  }
};


const handleGithubSignIn = async () => {
  try {
    const user = await signInWithGithub();
    console.log('GitHub user:', user);
    // Set auth flag to true on success
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/dashboard'); // redirect after login
  } catch (err) {
    console.error('GitHub sign-in failed:', err);
  }
};

const handleFormSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // Here you should do your email/password authentication logic (e.g., Firebase email/password)
  // For example purpose, let's just simulate success:

  localStorage.setItem('isAuthenticated', 'true');
  navigate('/dashboard');
};

  return (
    // Note: The original code had a <Layout>, you might want to wrap this in it.
    <PageContainer>
      <FormContainer>
        <FormContent>
          <LogoContainer>
            <img src="/assets/carbon_deployment-pattern.png" alt="RunMyInfra Logo" height={28} />

            runmyinfra
          </LogoContainer>

          <Title>Welcome back!</Title>
          <Subtitle>Enter your Credentials to access your account</Subtitle>
          
          <LoginForm onSubmit={handleFormSubmit}>
            <InputWrapper>
              <Label htmlFor="email">Email address</Label>
              <Input id="email" name="email" type="email" placeholder="Enter your email" />
            </InputWrapper>

            <InputWrapper>
                <PasswordHeader>
                    <Label htmlFor="password">Password</Label>
                    <ForgotPasswordLink to="/forgot-password">forgot password</ForgotPasswordLink>
                </PasswordHeader>
              <Input id="password" name="password" type="password" placeholder="Name" />
            </InputWrapper>

            <OptionsContainer>
                <Checkbox id="remember" />
                <CheckboxLabel htmlFor="remember">
                    Remember for 30 days
                </CheckboxLabel>
            </OptionsContainer>

            <LoginButton type="submit">Login</LoginButton>
          </LoginForm>

          <Divider>Or</Divider>
          
          <SocialButtonsContainer>
              <SocialButton onClick={handleGoogleSignIn}>
                <svg viewBox="0 0 48 48">
                    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C44.438,36.338,48,30.836,48,24C48,22.659,47.862,21.35,47.611,20.083z"></path>
                </svg>
                Sign in with Google
              </SocialButton>
              <SocialButton>
                 <svg viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z" />
                </svg>
                Sign in with Github
              </SocialButton>
          </SocialButtonsContainer>
          
          <SignUpPrompt>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </SignUpPrompt>
        </FormContent>
      </FormContainer>
      <ImageContainer />
    </PageContainer>
  );
};

export default LoginPage;