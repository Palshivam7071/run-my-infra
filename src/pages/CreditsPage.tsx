import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';

// --- Component Imports ---
import Sidebar from '../components/Sidebar';

// --- ICONS ---
import {
  FiBell, FiSun, FiPlus, FiTrendingUp, FiCalendar, FiArrowUp
} from 'react-icons/fi';
import { RiCoinsLine } from 'react-icons/ri';

// --- GLOBAL STYLES & THEME ---
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  body { margin: 0; font-family: 'Inter', sans-serif; background-color: #F9FAFB; color: #111827; }
  * { box-sizing: border-box; }
`;

const theme = {
  colors: {
    primary: '#3B82F6', white: '#FFFFFF', gray50: '#F9FAFB', gray100: '#F3F4F6',
    gray200: '#E5E7EB', gray400: '#9CA3AF', gray500: '#6B7280', gray900: '#111827',
    green: '#10B981', yellow: '#F59E0B'
  },
  spacing: {
    '1': '4px', '2': '8px', '3': '12px', '4': '16px', '5': '20px', '6': '24px', '8': '32px', '10': '40px',
  },
  radii: { md: '6px', lg: '8px', xl: '12px', full: '9999px' },
  fontWeights: { regular: 400, medium: 500, semibold: 600, bold: 700 }
};

// --- MOCK DATA ---
const pricingPlans = [
  { name: 'Starter Pack', price: 9, credits: 50, popular: false },
  { name: 'Developer Pack', price: 29, credits: 200, popular: true },
  { name: 'Pro Pack', price: 69, credits: 500, popular: false },
  { name: 'Enterprise Pack', price: 129, credits: 1000, popular: false },
];

const usageHistory = [
  { date: 'Jan 15, 2024', action: 'Deployment: my-awesome-app', credits: -5, remaining: 42 },
  { date: 'Jan 14, 2024', action: 'Deployment: api-backend', credits: -3, remaining: 47 },
  { date: 'Jan 12, 2024', action: 'Credits purchased', credits: 100, remaining: 50 },
  { date: 'Jan 10, 2024', action: 'Deployment: landing-page', credits: -2, remaining: 50 },
  { date: 'Jan 8, 2024', action: 'Deployment: docs-website', credits: -4, remaining: 48 },
];

// --- STYLED COMPONENTS ---
const PageWrapper = styled.div`
  display: flex; min-height: 100vh;
`;
const MainContent = styled.main`
  flex: 1; padding: ${theme.spacing[6]} ${theme.spacing[10]};
  background-color: ${theme.colors.gray50};
`;
const TopHeader = styled.header`
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: ${theme.spacing[8]};
`;
const TopHeaderTitle = styled.h1`
  font-size: 24px; font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray900}; margin: 0;
`;
const HeaderActions = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
`;
const IconGroup = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
  svg { font-size: 20px; color: ${theme.colors.gray500}; cursor: pointer; }
`;
const ProfileIcon = styled.div`
  width: 32px; height: 32px; border-radius: 50%;
  background-color: ${theme.colors.gray900}; cursor: pointer;
`;

// CORRECTED: Added type definition for 'variant' prop
const Button = styled.button<{ variant?: 'outline' | 'primary' }>`
  display: flex; align-items: center; gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[4]};
  border-radius: ${theme.radii.lg}; font-size: 14px;
  font-weight: ${theme.fontWeights.medium}; cursor: pointer;
  background-color: ${props => props.variant === 'outline' ? theme.colors.white : theme.colors.primary};
  color: ${props => props.variant === 'outline' ? theme.colors.gray900 : theme.colors.white};
  border: 1px solid ${props => props.variant === 'outline' ? theme.colors.gray200 : theme.colors.primary};
  transition: background-color 0.2s;
  &:hover {
    background-color: ${props => props.variant === 'outline' ? theme.colors.gray50 : '#2563EB'};
  }
`;

const PageHeader = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: ${theme.spacing[8]};
  .title-group {
    display: flex; align-items: center; gap: ${theme.spacing[3]};
    h2 { font-size: 30px; font-weight: ${theme.fontWeights.bold}; margin: 0; }
    p { font-size: 16px; color: ${theme.colors.gray500}; margin: 4px 0 0 0; }
  }
`;

const Section = styled.section`
  margin-bottom: ${theme.spacing[10]};
`;
const SectionTitle = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[3]};
  margin-bottom: ${theme.spacing[2]};
  h3 { font-size: 20px; font-weight: ${theme.fontWeights.semibold}; margin: 0; }
  p { font-size: 14px; color: ${theme.colors.gray500}; margin: 0; }
`;

const TwoColumnGrid = styled.div`
  display: grid; grid-template-columns: 2fr 1fr;
  gap: ${theme.spacing[6]};
`;
const Card = styled.div`
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  padding: ${theme.spacing[6]};
`;

const BalanceCard = styled(Card)`
  .balance-value {
    font-size: 48px; font-weight: ${theme.fontWeights.bold};
    color: ${theme.colors.gray900};
    span {
      font-size: 24px; font-weight: ${theme.fontWeights.medium};
      color: ${theme.colors.gray400};
    }
  }
`;
const ProgressBarContainer = styled.div`
  width: 100%; background-color: ${theme.colors.gray200};
  border-radius: ${theme.radii.full}; height: 8px;
  margin: ${theme.spacing[4]} 0;
`;

// CORRECTED: Added type definition for 'percentage' prop
const ProgressBar = styled.div<{ percentage: number }>`
  width: ${props => props.percentage}%;
  height: 100%; background-color: ${theme.colors.primary};
  border-radius: ${theme.radii.full};
`;
const BalanceText = styled.div`
  display: flex; justify-content: space-between;
  font-size: 14px; color: ${theme.colors.gray500};
`;
const UsageSummaryCard = styled(Card)`
  display: flex; flex-direction: column;
`;
const SummaryRow = styled.div`
  display: flex; justify-content: space-between;
  padding: ${theme.spacing[3]} 0;
  border-bottom: 1px solid ${theme.colors.gray200};
  &:last-child { border-bottom: none; }
  .label { color: ${theme.colors.gray500}; font-size: 14px; }
  .value { font-weight: ${theme.fontWeights.medium}; }
`;

const PricingGrid = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing[6]};
`;

// CORRECTED: Added type definition for 'popular' prop
const PricingCard = styled.div<{ popular?: boolean }>`
  position: relative;
  background-color: ${theme.colors.white};
  border: 1px solid ${props => props.popular ? theme.colors.primary : theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  padding: ${theme.spacing[6]}; text-align: center;
  h4 { font-size: 18px; font-weight: ${theme.fontWeights.semibold}; margin: 0 0 ${theme.spacing[2]} 0; }
  .price {
    font-size: 48px; font-weight: ${theme.fontWeights.bold}; margin: ${theme.spacing[2]} 0;
    span { font-size: 30px; }
  }
  .credits { color: ${theme.colors.gray500}; margin-bottom: ${theme.spacing[6]}; }
`;
const PopularBadge = styled.div`
  position: absolute; top: -14px; left: 50%;
  transform: translateX(-50%);
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  padding: 4px 12px; border-radius: ${theme.radii.full};
  font-size: 12px; font-weight: ${theme.fontWeights.medium};
`;

const HistoryContainer = styled(Card)`
  padding: 0;
`;
const HistoryTable = styled.div`
  display: grid; grid-template-columns: 1fr 3fr 1.5fr 1fr;
  width: 100%; gap: ${theme.spacing[4]};
`;
const HistoryHeader = styled(HistoryTable)`
  padding: ${theme.spacing[3]} ${theme.spacing[6]};
  color: ${theme.colors.gray500}; font-size: 12px;
  font-weight: ${theme.fontWeights.medium}; text-transform: uppercase;
  letter-spacing: 0.05em; border-bottom: 1px solid ${theme.colors.gray200};
`;
const HistoryRow = styled(HistoryTable)`
  padding: ${theme.spacing[4]} ${theme.spacing[6]};
  align-items: center; border-bottom: 1px solid ${theme.colors.gray200};
  font-size: 14px; color: ${theme.colors.gray900};
  &:last-child { border-bottom: none; }
`;

// CORRECTED: Added the missing MetaInfo component definition
const MetaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
`;

// CORRECTED: Added type definition for 'positive' prop
const CreditChange = styled.span<{ positive?: boolean }>`
  font-weight: ${theme.fontWeights.medium};
  color: ${props => props.positive ? theme.colors.green : 'inherit'};
  display: flex; align-items: center; gap: ${theme.spacing[1]};
`;

// --- The Main Component ---
const CreditsPage: React.FC = () => {
  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Sidebar />
        <MainContent>
          <TopHeader>
            <TopHeaderTitle>Credits</TopHeaderTitle>
            <HeaderActions>
              <IconGroup><FiBell /><ProfileIcon /><FiSun /></IconGroup>
            </HeaderActions>
          </TopHeader>

          <PageHeader>
            <div className='title-group'>
              <RiCoinsLine size={32} color={theme.colors.yellow} />
              <div>
                <h2>Credits</h2>
                <p>Manage your deployment credits and usage</p>
              </div>
            </div>
            <Button><FiPlus size={16} /> Buy More Credits</Button>
          </PageHeader>
          
          <Section>
            <TwoColumnGrid>
              <BalanceCard>
                <SectionTitle>
                  <RiCoinsLine size={20} color={theme.colors.yellow} />
                  <h3>Current Balance</h3>
                </SectionTitle>
                <p style={{color: theme.colors.gray500, fontSize: '14px'}}>Your available deployment credits</p>
                <div className='balance-value'>42 <span>/ 200 credits</span></div>
                <ProgressBarContainer>
                  <ProgressBar percentage={79.0} />
                </ProgressBarContainer>
                <BalanceText>
                  <span>158 credits used</span>
                  <span>79.0% consumed</span>
                </BalanceText>
              </BalanceCard>

              <UsageSummaryCard>
                <SectionTitle>
                  <FiTrendingUp size={20} color={theme.colors.green} />
                  <h3>This Month</h3>
                </SectionTitle>
                <p style={{color: theme.colors.gray500, fontSize: '14px'}}>Credits usage summary</p>
                <div style={{marginTop: theme.spacing[4]}}>
                  <SummaryRow>
                    <span className='label'>Deployments</span>
                    <span className='value'>14 credits</span>
                  </SummaryRow>
                  <SummaryRow>
                    <span className='label'>Builds</span>
                    <span className='value'>8 credits</span>
                  </SummaryRow>
                  <SummaryRow>
                    <span className='label'>Total Used</span>
                    <span className='value'>22 credits</span>
                  </SummaryRow>
                </div>
              </UsageSummaryCard>
            </TwoColumnGrid>
          </Section>

          <Section>
            <SectionTitle>
              <FiPlus size={20} />
              <div>
                <h3>Buy More Credits</h3>
                <p>Choose a credit package that fits your deployment needs</p>
              </div>
            </SectionTitle>
            <PricingGrid>
              {pricingPlans.map(plan => (
                <PricingCard key={plan.name} popular={plan.popular}>
                  {plan.popular && <PopularBadge>Most Popular</PopularBadge>}
                  <h4>{plan.name}</h4>
                  <div className='price'><span>$</span>{plan.price}</div>
                  <p className='credits'>{plan.credits} credits</p>
                  <Button variant={plan.popular ? 'primary' : 'outline'}>Purchase</Button>
                </PricingCard>
              ))}
            </PricingGrid>
          </Section>

          <Section>
            <SectionTitle>
              <FiTrendingUp size={20} />
              <div>
                <h3>Credit Usage History</h3>
                <p>Track your credit spending and top-ups</p>
              </div>
            </SectionTitle>
            <HistoryContainer>
              <HistoryHeader>
                <div>Date</div>
                <div>Action</div>
                <div>Credits</div>
                <div>Remaining</div>
              </HistoryHeader>
              {usageHistory.map((item, index) => (
                <HistoryRow key={index}>
                  <MetaInfo><FiCalendar /> {item.date}</MetaInfo>
                  <div>{item.action}</div>
                  <CreditChange positive={item.credits > 0}>
                    {item.credits > 0 ? <><FiArrowUp size={14}/> +{item.credits} credits</> : `- ${Math.abs(item.credits)} credits`}
                  </CreditChange>
                  <div>{item.remaining} credits</div>
                </HistoryRow>
              ))}
            </HistoryContainer>
          </Section>

        </MainContent>
      </PageWrapper>
    </>
  );
};

export default CreditsPage;