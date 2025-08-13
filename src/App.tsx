import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import GlobalStyles from './styles/globalStyles';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import NewDeployment from './pages/NewDeployment';
import Dashboard from './pages/Dashboard';
import NewProject from './pages/NewProject';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import DeploymentsPage from './pages/DeploymentsPage';
import CreditsPage from './pages/CreditsPage';
import PlansAndBillingPage from './PlansAndBillingPage';
import SettingsPage from './pages/SettingsPage';
// --- ADDED IMPORT ---
// Import the new deployment flow page we created
import DeploymentFlowPage from './pages/DeploymentFlowPage';
import GitHubCallbackPage from './pages/auth/GitHubCallbackPage';
import AwsCredentialsGuidePage from './pages/AwsCredentialsGuidePage';

// Protected route component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <Routes>
          {/* --- Unprotected Routes --- */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* --- Protected Routes --- */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/projects" 
            element={
              <ProtectedRoute>
                <ProjectDetailsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/projects/:id" 
            element={
              <ProtectedRoute>
                <ProjectDetails />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/projects/:id/deploy" 
            element={
              <ProtectedRoute>
                <NewDeployment />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/projects/new" 
            element={
              <ProtectedRoute>
                <NewProject />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/deployments" 
            element={
              <ProtectedRoute>
                <DeploymentsPage />
              </ProtectedRoute>
            } 
          />
           <Route 
            path="/credits" 
            element={
              <ProtectedRoute>
                <CreditsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/billing" 
            element={
              <ProtectedRoute>
                <PlansAndBillingPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            } 
          />
          
          {/* --- ADDED ROUTE FOR THE NEW DEPLOYMENT FLOW --- */}
          <Route 
            path="/deploy/new" 
            element={
              <ProtectedRoute>
                <DeploymentFlowPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/docs/aws-credentials-guide" 
            element={
              <ProtectedRoute>
                <AwsCredentialsGuidePage />
              </ProtectedRoute>
            } 
          />
          
         
          <Route 
            path="/auth/github/callback" 
            element={
              <ProtectedRoute>
                <GitHubCallbackPage />
              </ProtectedRoute>
            } 
          />

          {/* --- Catch-all Route --- */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;