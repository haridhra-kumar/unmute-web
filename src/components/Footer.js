import React from 'react';
import styled from 'styled-components';

const Banner = styled.div`
  background: #fff3cd;
  color: #856404;
  font-weight: 800;
  font-size: 1.08rem;
  padding: 1.1rem 0.5rem;
  text-align: center;
  border-bottom: 2px solid #ffeeba;
  letter-spacing: 0.01em;
`;

const CrisisLinks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3em;
  margin: 0.7em 0 1.2em 0;
  font-size: 1.08rem;
`;

const CrisisLink = styled.a`
  color: #b71c1c;
  font-weight: 700;
  text-decoration: underline;
  margin: 0 0.5em;
  &:hover {
    color: #d32f2f;
  }
`;

const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.colors.deepCharcoalNavy};
  color: ${({ theme }) => theme.colors.lightMistGray};
  padding: 2.5rem 0 1.2rem 0;
  box-shadow: 0 -2px 12px rgba(55, 55, 71, 0.08);
  margin-top: 3rem;
`;

const Content = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
`;

const Section = styled.div`
  flex: 1 1 200px;
`;

const Title = styled.h4`
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.softAquamarine};
`;

const Link = styled.a`
  display: block;
  color: ${({ theme }) => theme.colors.lightMistGray};
  text-decoration: none;
  margin-bottom: 0.7rem;
  font-size: 1rem;
  transition: color 0.2s;
  &:hover {
    color: ${({ theme }) => theme.colors.softAquamarine};
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 1.2rem;
  margin-top: 0.5rem;
`;

const SocialIcon = styled.a`
  color: ${({ theme }) => theme.colors.softAquamarine};
  font-size: 1.5rem;
  transition: color 0.2s;
  &:hover {
    color: ${({ theme }) => theme.colors.mutedSteelBlue};
  }
`;

const Copyright = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-size: 0.95rem;
  margin-top: 2rem;
`;

const Footer = () => (
  <>
    <Banner>
      <span role="img" aria-label="caution">⚠️</span> This site is <b>not emergency support</b>. If you are in crisis, please use a helpline below.
    </Banner>
    <FooterContainer>
      <CrisisLinks>
        <span><b>Crisis Helplines:</b></span>
        <CrisisLink href="tel:988">988 Suicide & Crisis Lifeline (US)</CrisisLink>
        <CrisisLink href="https://icallhelpline.org/" target="_blank" rel="noopener noreferrer">iCall India</CrisisLink>
      </CrisisLinks>
      <Content>
        <Section>
          <Title>Contact Us</Title>
          <Link href="mailto:hello@unmute.com">hello@unmute.com</Link>
          <Link href="tel:+1234567890">+1 234 567 890</Link>
        </Section>
        <Section>
          <Title>Our Blogs</Title>
          <Link href="#">Latest Articles</Link>
          <Link href="#">Mental Health Tips</Link>
          <Link href="#">Community Stories</Link>
        </Section>
        <Section>
          <Title>Follow Us</Title>
          <Socials>
            <SocialIcon href="#" aria-label="Instagram">&#x1F4F7;</SocialIcon>
            <SocialIcon href="#" aria-label="Twitter">&#x1F426;</SocialIcon>
            <SocialIcon href="#" aria-label="LinkedIn">&#x1F465;</SocialIcon>
          </Socials>
        </Section>
      </Content>
      <div className="text-xs text-[#7a88a8] mt-2" style={{ textAlign: 'right', opacity: 0.6 }}>
        <a href="/admin-login" className="hover:underline">Admin Login</a>
      </div>
      <Copyright>
        &copy; {new Date().getFullYear()} Unmute. All rights reserved.
      </Copyright>
    </FooterContainer>
  </>
);

export default Footer; 