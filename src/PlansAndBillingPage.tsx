import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';

// --- Component Imports ---
import Sidebar from './components/Sidebar';

// --- ICONS ---
// CORRECTED: Added FiDownload and FiExternalLink to the import list
import {
    FiBell, FiSun, FiCheckCircle, FiFileText, FiDownload, FiExternalLink
} from 'react-icons/fi';

// --- GLOBAL STYLES & THEME ---
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  body { margin: 0; font-family: 'Inter', sans-serif; background-color: #F9FAFB; color: #111827; }
  * { box-sizing: border-box; }
`;

const theme = {
  colors: {
    primary: '#3B82F6', primaryLight: '#EBF0FF', white: '#FFFFFF', gray50: '#F9FAFB',
    gray100: '#F3F4F6', gray200: '#E5E7EB', gray400: '#9CA3AF',
    gray500: '#6B7280', gray900: '#111827', green: '#10B981',
  },
  spacing: {
    '1': '4px', '2': '8px', '3': '12px', '4': '16px', '5': '20px', '6': '24px', '8': '32px', '10': '40px',
  },
  radii: { md: '6px', lg: '8px', xl: '12px', full: '9999px' },
  fontWeights: { regular: 400, medium: 500, semibold: 600, bold: 700 }
};

// --- MOCK DATA ---
const plans = {
    monthly: [
        { name: 'Free', price: 0, credits: 10, popular: false, isCurrent: false, features: ['10 deployment credits/month', 'Basic GitHub integration', 'Community support', 'Single AWS region'] },
        { name: 'Pro', price: 19, credits: 200, popular: true, isCurrent: true, features: ['200 deployment credits/month', 'Advanced GitHub integration', 'Priority support', 'Multiple AWS regions', 'Custom domains', 'Environment variables'] },
        { name: 'Enterprise', price: 'Custom', credits: 'Unlimited', popular: false, isCurrent: false, features: ['Unlimited deployments', 'Dedicated support', 'Custom AWS setup', 'SSO integration', 'Advanced analytics', 'SLA guarantee'] },
    ],
    yearly: [
        { name: 'Free', price: 0, credits: 10, popular: false, isCurrent: false, features: ['10 deployment credits/month', 'Basic GitHub integration', 'Community support', 'Single AWS region'] },
        { name: 'Pro', price: 190, credits: 2400, popular: true, isCurrent: true, features: ['2400 deployment credits/year', 'Advanced GitHub integration', 'Priority support', 'Multiple AWS regions', 'Custom domains', 'Environment variables'] },
        { name: 'Enterprise', price: 'Custom', credits: 'Unlimited', popular: false, isCurrent: false, features: ['Unlimited deployments', 'Dedicated support', 'Custom AWS setup', 'SSO integration', 'Advanced analytics', 'SLA guarantee'] },
    ]
};

const billingHistory = [
    { date: 'Jan 1, 2024', description: 'Pro Plan - Monthly', amount: 19.00 },
    { date: 'Dec 1, 2023', description: 'Pro Plan - Monthly', amount: 19.00 },
    { date: 'Nov 1, 2023', description: 'Pro Plan - Monthly', amount: 19.00 },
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
const Section = styled.section`
  margin-top: ${theme.spacing[10]};
`;
const SectionTitle = styled.div`
  h3 { font-size: 20px; font-weight: ${theme.fontWeights.semibold}; margin: 0 0 ${theme.spacing[1]} 0; }
  p { font-size: 14px; color: ${theme.colors.gray500}; margin: 0; }
`;
const Card = styled.div`
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  padding: ${theme.spacing[6]};
  margin-top: ${theme.spacing[4]};
`;
const Button = styled.button<{ variant?: 'primary' | 'outline', fullWidth?: boolean }>`
  display: flex; justify-content: center; align-items: center;
  gap: ${theme.spacing[2]}; padding: ${theme.spacing[2]} ${theme.spacing[4]};
  width: ${props => props.fullWidth ? '100%' : 'auto'};
  border-radius: ${theme.radii.lg}; font-size: 14px;
  font-weight: ${theme.fontWeights.medium}; cursor: pointer;
  background-color: ${props => props.variant === 'outline' ? theme.colors.white : theme.colors.primary};
  color: ${props => props.variant === 'outline' ? theme.colors.gray900 : theme.colors.white};
  border: 1px solid ${props => props.variant === 'outline' ? theme.colors.gray200 : theme.colors.primary};
  transition: background-color 0.2s;
  &:hover { background-color: ${props => props.variant === 'outline' ? theme.colors.gray50 : '#2563EB'}; }
`;

const PageHeader = styled.div`
  margin-top: ${theme.spacing[8]};
  .title-group {
    display: flex;
    align-items: center;
    gap: ${theme.spacing[3]};
    h2 { font-size: 30px; font-weight: ${theme.fontWeights.bold}; margin: 0; }
    p { font-size: 16px; color: ${theme.colors.gray500}; margin: 4px 0 0 0; }
  }
`;

const CurrentPlanCard = styled(Card)`
  display: flex; justify-content: space-between; align-items: center;
  background-color: ${theme.colors.primaryLight};
  border-color: ${theme.colors.primary};
`;
const PlanInfo = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
  .icon-bg {
    width: 40px; height: 40px; border-radius: 50%;
    background-color: ${theme.colors.white}; display: flex;
    align-items: center; justify-content: center;
    svg { color: ${theme.colors.primary}; }
  }
  h4 { font-weight: ${theme.fontWeights.semibold}; margin: 0 0 4px 0; }
  p { color: ${theme.colors.gray500}; font-size: 14px; margin: 0; }
`;
const ActiveBadge = styled.span`
  background-color: ${theme.colors.white}; color: ${theme.colors.primary};
  padding: 4px 12px; border-radius: ${theme.radii.full};
  font-size: 12px; font-weight: ${theme.fontWeights.medium};
`;

const PlanChooserHeader = styled.div`
  display: flex; flex-direction: column; align-items: center;
  text-align: center; margin-bottom: ${theme.spacing[8]};
`;
const ToggleContainer = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[3]};
  margin-top: ${theme.spacing[4]};
`;
const ToggleSwitch = styled.label`
  position: relative; display: inline-block;
  width: 40px; height: 22px;
  input { opacity: 0; width: 0; height: 0; }
`;
const Slider = styled.span`
  position: absolute; cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: ${theme.colors.gray200};
  transition: .4s; border-radius: 22px;
  &:before {
    position: absolute; content: "";
    height: 16px; width: 16px; left: 3px; bottom: 3px;
    background-color: white; transition: .4s;
    border-radius: 50%;
  }
  input:checked + & { background-color: ${theme.colors.primary}; }
  input:checked + &:before { transform: translateX(18px); }
`;

const PricingGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: ${theme.spacing[6]};
`;
const PlanCard = styled.div<{ isPopular: boolean, isCurrent: boolean }>`
  position: relative;
  background-color: ${theme.colors.white};
  border: 1px solid ${props => props.isPopular ? theme.colors.primary : theme.colors.gray200};
  border-radius: ${theme.radii.xl};
  padding: ${theme.spacing[6]};
  display: flex; flex-direction: column;
`;
const PlanCardHeader = styled.div`
  display: flex; justify-content: space-between; align-items: flex-start;
  h4 { font-weight: ${theme.fontWeights.bold}; font-size: 18px; margin: 0; }
`;
const Badge = styled.span<{ type: 'popular' | 'current' }>`
  padding: 4px 10px; border-radius: ${theme.radii.full};
  font-size: 12px; font-weight: ${theme.fontWeights.medium};
  background-color: ${props => props.type === 'popular' ? theme.colors.primary : theme.colors.green};
  color: ${theme.colors.white};
`;
const Price = styled.div`
  margin: ${theme.spacing[4]} 0;
  font-size: 48px; font-weight: ${theme.fontWeights.bold};
  .per-month { font-size: 16px; color: ${theme.colors.gray500}; font-weight: ${theme.fontWeights.regular}; }
  .credits { font-size: 14px; color: ${theme.colors.gray500}; font-weight: ${theme.fontWeights.regular}; }
`;
const FeatureList = styled.ul`
  list-style: none; padding: 0; margin: 0;
  flex-grow: 1;
`;
const FeatureItem = styled.li`
  display: flex; align-items: center; gap: ${theme.spacing[3]};
  margin-bottom: ${theme.spacing[3]}; font-size: 14px;
  svg { color: ${theme.colors.green}; }
`;

const PaymentMethodCard = styled(Card)`
  display: flex; justify-content: space-between; align-items: center;
`;
const CardInfo = styled.div`
  display: flex; align-items: center; gap: ${theme.spacing[4]};
  .card-brand {
    background-color: #4C42E6; color: white;
    font-size: 12px; font-weight: bold;
    padding: 6px 12px; border-radius: ${theme.radii.md};
  }
  .card-details {
    p { margin: 0 0 4px 0; font-weight: ${theme.fontWeights.medium}; }
    span { font-size: 14px; color: ${theme.colors.gray500}; }
  }
`;

const HistoryContainer = styled(Card)`
  padding: 0;
`;
const HistoryHeader = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  padding: ${theme.spacing[4]} ${theme.spacing[6]};
`;
const HistoryTable = styled.table`
  width: 100%; border-collapse: collapse;
`;
const Th = styled.th`
  text-align: left; padding: ${theme.spacing[3]} ${theme.spacing[6]};
  color: ${theme.colors.gray500}; font-size: 12px;
  font-weight: ${theme.fontWeights.medium}; text-transform: uppercase;
  letter-spacing: 0.05em; border-bottom: 1px solid ${theme.colors.gray200};
`;
const Td = styled.td`
  padding: ${theme.spacing[4]} ${theme.spacing[6]};
  border-bottom: 1px solid ${theme.colors.gray200};
  font-size: 14px; color: ${theme.colors.gray900};
`;
const StatusPill = styled.span`
  display: inline-flex; align-items: center; padding: 4px 10px;
  border-radius: ${theme.radii.full}; font-size: 12px;
  font-weight: ${theme.fontWeights.medium};
  background-color: #D1FAE5; color: #065F46;
`;
const CtaCard = styled.div`
  background-color: ${theme.colors.primaryLight};
  border-radius: ${theme.radii.xl};
  padding: ${theme.spacing[8]}; text-align: center;
  h3 { font-size: 20px; font-weight: ${theme.fontWeights.semibold}; margin: 0 0 ${theme.spacing[2]} 0; }
  p { max-width: 600px; margin: 0 auto ${theme.spacing[6]} auto; color: ${theme.colors.gray500}; }
`;

// --- The Main Component ---
const PlansAndBillingPage: React.FC = () => {
    const [isYearly, setIsYearly] = useState(false);
    const currentPlans = isYearly ? plans.yearly : plans.monthly;

    return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Sidebar />
        <MainContent>
            <TopHeader>
                <TopHeaderTitle>Plans & Billing</TopHeaderTitle>
                <HeaderActions><IconGroup><FiBell /><ProfileIcon /><FiSun /></IconGroup></HeaderActions>
            </TopHeader>

            <Section>
                <PageHeader>
                    <div className='title-group'>
                        <FiFileText size={28} />
                        <div>
                            <h2>Plans & Billing</h2>
                            <p>Manage your subscription and billing information</p>
                        </div>
                    </div>
                </PageHeader>
                <CurrentPlanCard>
                    <PlanInfo>
                        <div className='icon-bg'><FiFileText size={20}/></div>
                        <div>
                            <h4>Current Plan: Pro</h4>
                            <p>Valid until August 21, 2024</p>
                        </div>
                    </PlanInfo>
                    <ActiveBadge>Active</ActiveBadge>
                </CurrentPlanCard>
            </Section>
            
            <Section>
                <PlanChooserHeader>
                    <SectionTitle>
                        <h3>Choose Your Plan</h3>
                        <p>Select the perfect plan for your deployment needs</p>
                    </SectionTitle>
                    <ToggleContainer>
                        <span>Monthly</span>
                        <ToggleSwitch>
                            <input type="checkbox" checked={isYearly} onChange={() => setIsYearly(!isYearly)} />
                            <Slider />
                        </ToggleSwitch>
                        <span>Yearly</span>
                    </ToggleContainer>
                </PlanChooserHeader>
                <PricingGrid>
                    {currentPlans.map(plan => (
                        <PlanCard key={plan.name} isPopular={plan.popular} isCurrent={plan.isCurrent}>
                            <PlanCardHeader>
                                <h4>{plan.name}</h4>
                                {plan.popular && <Badge type="popular">Most Popular</Badge>}
                            </PlanCardHeader>
                            <Price>
                                {typeof plan.price === 'number' ? <>${plan.price}</> : plan.price}
                                {typeof plan.price === 'number' && <span className='per-month'> / per month</span>}
                                <div className='credits'>{plan.credits} credits</div>
                            </Price>
                            <FeatureList>
                                {plan.features.map(feature => <FeatureItem key={feature}><FiCheckCircle size={16}/> {feature}</FeatureItem>)}
                            </FeatureList>
                            <Button fullWidth variant={plan.isCurrent ? 'outline' : 'primary'}>
                                {plan.isCurrent ? 'Current Plan' : (plan.name === 'Enterprise' ? 'Contact Sales' : 'Upgrade')}
                            </Button>
                        </PlanCard>
                    ))}
                </PricingGrid>
            </Section>

            <Section>
                <SectionTitle><h3>Payment Method</h3><p>Manage your payment information</p></SectionTitle>
                <PaymentMethodCard>
                    <CardInfo>
                        <div className='card-brand'>VISA</div>
                        <div className='card-details'>
                            <p>•••• •••• •••• 4242</p>
                            <span>Expires 12/27</span>
                        </div>
                    </CardInfo>
                    <Button variant="outline">Update</Button>
                </PaymentMethodCard>
            </Section>

            <Section>
                <HistoryContainer>
                    <HistoryHeader>
                        <SectionTitle><h3>Billing History</h3><p>Your payment and invoice history</p></SectionTitle>
                        <Button variant='outline'><FiDownload size={16}/> Export</Button>
                    </HistoryHeader>
                    <HistoryTable>
                        <thead>
                            <tr>
                                <Th>Date</Th><Th>Description</Th><Th>Amount</Th><Th>Status</Th><Th>Invoice</Th>
                            </tr>
                        </thead>
                        <tbody>
                            {billingHistory.map((item, index) => (
                                <tr key={index}>
                                    <Td>{item.date}</Td>
                                    <Td>{item.description}</Td>
                                    <Td>${item.amount.toFixed(2)}</Td>
                                    <Td><StatusPill>Paid</StatusPill></Td>
                                    <Td><a href="#"><FiExternalLink /></a></Td>
                                </tr>
                            ))}
                        </tbody>
                    </HistoryTable>
                </HistoryContainer>
            </Section>
            
            <Section>
                <CtaCard>
                    <h3>Need a Custom Solution?</h3>
                    <p>Our Enterprise plan offers unlimited deployments, dedicated support, and custom AWS configurations tailored to your organization's needs.</p>
                    <Button>Contact Sales Team</Button>
                </CtaCard>
            </Section>

        </MainContent>
      </PageWrapper>
    </>
  );
};

export default PlansAndBillingPage;