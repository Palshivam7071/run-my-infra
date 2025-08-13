// src/components/landing/Faq.tsx
import React, { useState } from 'react';
import styled from 'styled-components';

// --- Interface for our custom props (Unchanged) ---
interface FaqStyleProps {
  isOpen: boolean;
}

const FaqSection = styled.section`
  position: relative;
  padding: 8rem 1.5rem;
  background-color: #ffffff;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
`;

// --- Left Column: Header ---
const SectionHeader = styled.div`
  position: relative;
  text-align: left;
  padding: 2rem;
  border-radius: 16px;
  overflow: hidden;
  height: 100%;
`;

/*
 *  FIX #1: IMPLEMENTING THE FADE/VIGNETTE EFFECT
 *  - This is now a div, not an img.
 *  - The image is set as a background-image.
 *  - mask-image with a linear-gradient creates the fade at the top and bottom.
 */
const HeaderBackgroundImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/assets/uzhQKApcOHAfeCyzGNqIDGHtA8.png.png'); /* Your image path */
  background-size: cover;
  background-position: center;
  z-index: 0;
  opacity: 1;

  /* Adjusted fade to show more image on top */
  mask-image: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.7) 0%,
    black 20%,
    black 80%,
    rgba(0, 0, 0, 0.7) 100%
  );

  /* For Safari support */
  -webkit-mask-image: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.7) 0%,
    black 20%,
    black 80%,
    rgba(0, 0, 0, 0.7) 100%
  );
`;


const HeaderTextWrapper = styled.div`
  position: relative;
  z-index: 1;
`;

// ... (SectionTag, SectionTitle, SectionSubtitle are unchanged) ...

const SectionTag = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem; /* Slightly increased gap for the image */
  padding: 8px 16px;
  background-color: #ffffff;
  border-radius: 9999px;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: #1F2937;
  border: 6px solid #f5f5f5ff;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05);

  /* 1. STYLING THE ICON IMAGE */
  img {
    width: 18px;
    height: 18px;
  }
`;

const SectionTitle = styled.h2`
  font-family: 'Urbanist', sans-serif;
  font-weight: 600;
  font-size: 3rem;
  color: #292929;
  line-height: 1.2;
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  color: rgba(41, 41, 41, 0.7);
  max-width:360px;
  line-height: 1.6;
`;

// --- Right Column: The Accordion ---
const FaqContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

/*
 *  FIX #2: IMPLEMENTING THE CORRECT CARD STYLE
 *  - Background is now ALWAYS the lavender color.
 *  - Border is now ALWAYS the purple color.
 *  - box-shadow is now a "glow" that spreads equally on all sides.
 */
const FaqItem = styled.div<FaqStyleProps>`
  background: #F5F3FF; /* All cards are now colored */
  border: 1px solid #E0D9F5; /* All cards have the purple border */
  padding: 1.5rem;
  transition: all 0.3s ease;
  border-radius: 16px;
  
  /* The ambient, "glowing" color shadow that spreads equally */
  box-shadow: 0 0 25px rgba(60, 131, 246, 0.08);

  /* The "lift" effect when a card is open */
  ${props =>
    props.isOpen &&
    `
    transform: scale(1.02) translateY(-2px);
    box-shadow: 0 0 35px rgba(60, 131, 246, 0.15);
  `}
`;

// ... (QuestionRow, QuestionText, Answer, Icon are unchanged) ...
const QuestionRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  gap: 1rem;
`;

const QuestionText = styled.h3`
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;
  font-weight: 500;
  color: #292929;
`;

const Answer = styled.div<FaqStyleProps>`
  font-family: 'Inter', sans-serif;
  color: rgba(41, 41, 41, 0.7);
  font-size: 1rem;
  line-height: 1.6;
  max-height: ${props => (props.isOpen ? '200px' : '0')};
  overflow: hidden;
  transition: all 0.4s ease;
  padding-top: ${props => (props.isOpen ? '1rem' : '0')};
`;

const Icon = styled.span<FaqStyleProps>`
  font-size: 1.75rem;
  font-weight: 300;
  color: #3C83F6;
  flex-shrink: 0;
  transition: transform 0.3s ease;
  transform: ${props => (props.isOpen ? 'rotate(45deg)' : 'rotate(0)')};
`;



// --- Data and Icons (Unchanged) ---
const faqData = [
    { question: "How do I get started with Owl?", answer: "To get started, just share your project goals with us. We'll walk you through everything and provide the tools and support needed to bring your vision to life—fast and hassle-free." },
    { question: "Is it beginner-friendly and easy to edit?", answer: "Yes, our platform is designed with a user-friendly interface that is intuitive for both beginners and experts." },
    { question: "Is there a refund or money-back guarantee?", answer: "We offer a 30-day money-back guarantee if you are not satisfied with our service for any reason." },
    { question: "Will I need coding skills to use it?", answer: "No, our core features are designed to be used without writing any code. Our AI agents handle the complex tasks." },
    { question: "What's included after I purchase the template?", answer: "You get full access to the platform, including all features, standard support, and regular updates." },
    { question: "Can I customize the platform to fit my needs?", answer: "Absolutely. The platform is highly customizable via our powerful API and integration options." },
];
const FaqTagIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#3C83F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9.08984 9C9.32495 8.16856 9.98821 7.5053 10.8196 7.27018C11.6511 7.03507 12.5358 7.22833 13.1991 7.7916C13.8624 8.35487 14.2319 9.23956 14.1998 10.14C14.1677 11.0404 13.7431 11.8752 13.0498 12.42" stroke="#3C83F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 17H12.01" stroke="#3C83F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>

// --- Main Component Render ---
const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggleFaq = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <FaqSection>
      <Container>
        <SectionHeader>
          {/* This div now creates the background effect */}
          <HeaderBackgroundImage />
          <HeaderTextWrapper>
            <SectionTag>
              <img src="/assets/SVG1.png" alt="FAQs Icon" style={{ width: 24, height: 24, marginRight: 8 }} />
               FAQs</SectionTag>
            <SectionTitle>Common Questions, Clearly Answered</SectionTitle>
            <SectionSubtitle>All your questions about features, pricing, setup, and support—answered in one place.</SectionSubtitle>
          </HeaderTextWrapper>
        </SectionHeader>

        <FaqContainer>
          {faqData.map((faq, index) => (
            <FaqItem key={index} isOpen={openIndex === index}>
              <QuestionRow onClick={() => toggleFaq(index)}>
                <QuestionText>{faq.question}</QuestionText>
                <Icon isOpen={openIndex === index}>{openIndex === index ? '×' : '+'}</Icon>
              </QuestionRow>
              <Answer isOpen={openIndex === index}>{faq.answer}</Answer>
            </FaqItem>
          ))}
        </FaqContainer>
      </Container>
    </FaqSection>
  );
};

export default Faq;