import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FiArrowLeft } from 'react-icons/fi';

// --- Styled Components for the Guide Page ---

const PageWrapper = styled.div`
  background-color: #f9fafb;
  min-height: 100vh;
  padding: 2rem 1rem;
  font-family: 'Inter', sans-serif;
  color: #1f2937;
`;

const ContentContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 2rem 2.5rem;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
`;

const Header = styled.header`
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
  
  h1 {
    font-size: 1.75rem;
    font-weight: 600;
    margin: 0;
  }
  
  p {
    font-size: 1rem;
    color: #6b7280;
    margin: 0.5rem 0 0 0;
  }
`;

const Step = styled.div`
  margin-bottom: 2rem;
  
  h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0 0 0.75rem 0;
    border-left: 3px solid #3b82f6;
    padding-left: 0.75rem;
  }
`;

const OrderedList = styled.ol`
  list-style-type: decimal;
  padding-left: 1.5rem;
  
  li {
    margin-bottom: 0.75rem;
    line-height: 1.6;
  }
`;

const Screenshot = styled.img`
  width: 100%;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  margin: 0.5rem 0;
`;

const Code = styled.code`
  background-color: #f3f4f6;
  color: #4b5563;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'SF Mono', monospace;
  font-size: 0.9em;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: white;
  border: 1px solid #d1d5db;
  color: #374151;
  padding: 10px 16px;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 1.5rem;
  
  &:hover {
    background-color: #f9fafb;
  }
`;

const ImportantBox = styled.div`
  background-color: #fffbeb;
  border: 1px solid #fde68a;
  padding: 1rem;
  border-radius: 6px;
  
  p {
    color: #92400e;
    margin: 0;
    line-height: 1.6;
  }
`;


// --- The Guide Page Component ---

const AwsCredentialsGuidePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <ContentContainer>
        <BackButton onClick={() => navigate(-1)}>
          <FiArrowLeft />
          Back to Deployment
        </BackButton>

        <Header>
          <h1>How to Create AWS Credentials</h1>
          <p>
            This guide will walk you through creating a secure IAM User with the
            programmatic access keys needed for deployment.
          </p>
        </Header>
        
        <main>
          <Step>
            <h3>Step 1: Go to the IAM Service in AWS</h3>
            <OrderedList>
              <li>Sign in to your <a href="https://aws.amazon.com/console/" target="_blank" rel="noopener noreferrer">AWS Management Console</a>.</li>
              <li>In the top search bar, type <Code>IAM</Code> and select it from the results.</li>
            </OrderedList>
          </Step>

          <Step>
            <h3>Step 2: Create a New User</h3>
            <OrderedList>
              <li>In the IAM sidebar on the left, click on <strong>Users</strong>.</li>
              <li>Click the blue <strong>Create user</strong> button.</li>
              <li>For <strong>User name</strong>, enter something descriptive like <Code>runmyinfra-deploy-user</Code>.</li>
              <li>Click <strong>Next</strong>.</li>
            </OrderedList>
          </Step>
          
          <Step>
            <h3>Step 3: Set Permissions</h3>
            <OrderedList>
                <li>Select <strong>Attach policies directly</strong>.</li>
                <li>In the search box, find and check the box for the policy named <Code>AdministratorAccess</Code>. This is the simplest way to ensure all necessary permissions are granted.</li>
                <li>Click <strong>Next</strong>.</li>
            </OrderedList>
          </Step>

          <Step>
            <h3>Step 4: Review and Create</h3>
            <OrderedList>
              <li>Review the details to make sure everything looks correct.</li>
              <li>Click the <strong>Create user</strong> button.</li>
            </OrderedList>
          </Step>

          <Step>
            <h3>Step 5: Get Your Access Keys</h3>
            <OrderedList>
                <li>After the user is created, click on their name in the user list.</li>
                <li>Go to the <strong>Security credentials</strong> tab.</li>
                <li>Scroll down to the <strong>Access keys</strong> section and click <strong>Create access key</strong>.</li>
                <li>On the next screen, select <strong>Third-party service</strong> as the use case.</li>
                <li>Check the confirmation box and click <strong>Next</strong>.</li>
                <li>(Optional) Add a description tag, then click <strong>Create access key</strong>.</li>
            </OrderedList>
          </Step>
          
          <Step>
            <h3>Step 6: Copy Your Credentials</h3>
            <ImportantBox>
              <p><strong>⚠️ Important:</strong> This is the only time you will be able to see the Secret Access Key. Save these keys securely.</p>
            </ImportantBox>
            <OrderedList>
              <li>You will now see your <strong>Access key ID</strong> and <strong>Secret access key</strong>.</li>
              <li>Copy the <strong>Access key</strong> and paste it into the "AWS Access Key ID" field on our deployment page.</li>
              <li>Copy the <strong>Secret access key</strong> and paste it into the "AWS Secret Access Key" field.</li>
            </OrderedList>
          </Step>

        </main>
      </ContentContainer>
    </PageWrapper>
  );
};

export default AwsCredentialsGuidePage;