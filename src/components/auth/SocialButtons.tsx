import React from 'react';
import styled from 'styled-components';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';

const SocialButtons = ({
  onGoogleClick,
  onGithubClick,
}: {
  onGoogleClick: () => void;
  onGithubClick: () => void;
}) => (
  <>
    <SocialButton onClick={onGoogleClick}>
      <FcGoogle size={20} />
      Continue with Google
    </SocialButton>
    <SocialButton onClick={onGithubClick}>
      <FaGithub size={20} />
      Continue with GitHub
    </SocialButton>
  </>
);

export default SocialButtons;

const SocialButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
  }
`;
