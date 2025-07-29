import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 70vh;
  background: ${({ theme }) => theme.colors.softAquamarine};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 4rem 1rem 2rem 1rem;
`;

const Heading = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 1.2rem;
  font-family: 'Poppins', 'Rubik', 'Nunito', Arial, sans-serif;
`;

const Subheading = styled.h2`
  font-size: 1.3rem;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-weight: 500;
  margin-bottom: 2.5rem;
  text-align: center;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(55, 55, 71, 0.09);
  padding: 2.5rem 2rem;
  max-width: 800px;
  text-align: left;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  font-size: 1.15rem;
  line-height: 1.7;
`;

const Paragraph = styled.p`
  margin-bottom: 1.5rem;
  text-align: justify;
`;

const HighlightText = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const WhyUnmute = () => (
  <Wrapper>
    <Heading>Why Unmute?</Heading>
    <Subheading>Because your voice matters, and silence is not the answer.</Subheading>
    <Card>
      <Paragraph>
        In an increasingly noisy world, silence around mental health remains one of the most dangerous forms of isolation. Unmute was founded on a simple but powerful belief: that the act of speaking up, of unmuting, is the first step toward healing. We understand that many people, especially young adults and teens, find it difficult to name what they are feeling, let alone seek help for it. Whether it's due to stigma, fear of judgment, or simply not knowing where to turn, the result is the same: too many people suffer in silence.
      </Paragraph>
      
      <Paragraph>
        Unmute exists to offer an alternative. We are not just a platform or a service. We are a movement to normalize emotional expression, to build community around vulnerability, and to help users connect with themselves and others in a world that often demands emotional disconnection. <HighlightText>"Why Unmute?"</HighlightText> Because no one should be expected to carry the weight of their struggles alone. Because mental health should not be treated as an afterthought. And because learning to listen to ourselves and allowing others to hear us can be revolutionary.
      </Paragraph>
      
      <Paragraph>
        Our name reflects both a call to action and a promise: <HighlightText>Unmute yourself. Unmute your story. Unmute the support you deserve.</HighlightText>
      </Paragraph>
    </Card>
  </Wrapper>
);

export default WhyUnmute; 