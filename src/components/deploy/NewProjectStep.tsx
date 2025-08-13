import React, { useState } from 'react';
import styled from 'styled-components';

// --- Styled Components ---

const Card = styled.div`
  background-color: white;
  border-radius: 0.75rem; /* 12px */
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  padding: 2rem; /* 32px */
  width: 100%;
  max-width: 27rem; /* 448px */
  position: relative; /* Needed for absolute positioning of the close button */
`;

// FIX: Added a dedicated header container
const CardHeader = styled.div`
  margin-bottom: 1.5rem; /* 24px */
`;

const Title = styled.h2`
  font-size: 1.5rem; /* 24px */
  font-weight: 700;
  color: #1F2937; /* gray-800 */
  margin: 0;
  text-align: center; /* The title is centered in the image */
`;

// FIX: Added the Close Button with correct positioning
const CloseButton = styled.button`
  position: absolute;
  top: 1rem; /* 16px */
  right: 1rem; /* 16px */
  color: #9CA3AF; /* gray-400 */
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  line-height: 1;
  &:hover {
    color: #4B5563; /* gray-600 */
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem; /* 20px */
`;

const Label = styled.label`
  display: block;
  font-size: 0.875rem; /* 14px */
  font-weight: 500;
  color: #374151; /* gray-700 */
  margin-bottom: 0.5rem; /* 8px */
`;

const Input = styled.input`
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 0.6rem 0.75rem;
  background-color: white;
  border: 1px solid #D1D5DB; /* gray-300 */
  border-radius: 0.375rem; /* 6px */
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  color: #111827;
  &::placeholder { color: #9CA3AF; }
  &:focus { outline: none; border-color: #818CF8; box-shadow: 0 0 0 1px #818CF8; }
`;

// FIX: Added a styled textarea component
const Textarea = styled.textarea`
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 0.6rem 0.75rem;
  min-height: 100px; /* Give it some height */
  background-color: white;
  border: 1px solid #D1D5DB;
  border-radius: 0.375rem;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  color: #111827;
  resize: vertical; /* Allow vertical resizing */
  &::placeholder { color: #9CA3AF; }
  &:focus { outline: none; border-color: #818CF8; box-shadow: 0 0 0 1px #818CF8; }
`;

const ContinueButton = styled.button`
  width: 100%;
  /* FIX: Corrected button color to match image */
  background-color: #002afeff; /* A lighter indigo color */
  color: white;
  font-weight: 600;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 0.375rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.875rem;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: #002afeff;
  }

  &:disabled {
    /* FIX: Corrected disabled colors to match image */
    background-color: #002afeff;
    opacity:0.4;
    color: #f6f6f6ff;
    cursor: not-allowed;
  }
`;


// --- Type Definitions ---
interface ProjectDetails { name: string; description: string; }
interface NewProjectStepProps { 
  onContinue: (details: ProjectDetails) => void;
  onClose: () => void; // FIX: Added prop for closing
}

// --- React Component ---
const NewProjectStep: React.FC<NewProjectStepProps> = ({ onContinue, onClose }) => {
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');

  const handleContinue = () => {
    if (projectName.trim() === '') return;
    onContinue({ name: projectName, description });
  };

  return (
    <Card>
      {/* FIX: Close button added and linked to the onClose prop */}
      <CloseButton onClick={onClose} aria-label="Close and go to dashboard">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{width: '1.5rem', height: '1.5rem'}}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </CloseButton>
      <CardHeader>
        <Title>New Project Details</Title>
      </CardHeader>
      
      <Form onSubmit={(e) => { e.preventDefault(); if (projectName.trim()) handleContinue(); }}>
        <div>
          <Label htmlFor="project-name">
            Project/Service Name <span style={{ color: '#EF4444' }}>*</span>
          </Label>
          <Input
            type="text"
            id="project-name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Enter project name"
          />
        </div>
        
        <div>
          <Label htmlFor="description">Short Description</Label>
          {/* FIX: Changed from Input to Textarea */}
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A brief description (optional)"
            rows={3} // Suggest a default size
          />
        </div>
        
        <ContinueButton disabled={!projectName.trim()}>
          Continue
        </ContinueButton>
      </Form>
    </Card>
  );
};

export default NewProjectStep;