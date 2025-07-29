import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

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
  font-size: 2.7rem;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 0.7rem;
  font-family: 'Poppins', 'Rubik', 'Nunito', Arial, sans-serif;
  letter-spacing: 0.5px;
`;

const Description = styled.p`
  font-size: 1.18rem;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 2.5rem;
  max-width: 600px;
  text-align: center;
  opacity: 0.85;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.2rem;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const CardButton = styled.button`
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 24px rgba(55, 55, 71, 0.11);
  padding: 2.2rem 1.5rem 1.5rem 1.5rem;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.13s, box-shadow 0.13s;
  position: relative;
  min-height: 260px;
  outline: none;
  &:hover, &:focus {
    transform: translateY(-6px) scale(1.03);
    box-shadow: 0 8px 32px rgba(55, 55, 71, 0.16);
  }
`;

const CardImage = styled.div`
  width: 60px;
  height: 60px;
  background: #e0e7ef;
  border-radius: 50%;
  margin-bottom: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.2rem;
  color: #7a8fa6;
`;

const CardTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 0.7rem;
  letter-spacing: 0.2px;
`;

const toolkitData = [
  {
    title: 'I Just Need to Lie on the Floor for a Bit: A Starter Pack',
    image: '🛋️',
    path: '/floor-time'
  },
  {
    title: 'Emotionally Showering the Pain Away: A Starter Pack',
    image: '🚿',
    path: '/emotional-shower'
  },
  {
    title: '"Distract Me Before I Spiral, Please" Kit',
    image: '🦆',
    path: '/distract-me'
  },
  {
    title: '"I Doodle Therefore I Cope" Sketch Corner',
    image: '✏️',
    path: '/doodle-cope'
  },
  {
    title: 'Emergency Chill Button Guide',
    image: '🛑',
    path: '/emergency-chill'
  },
  {
    title: 'Coming Soon...',
    image: '✨',
    path: '/coming-soon'
  }
];

const YourTools = () => {
  const navigate = useNavigate();

  const handleCardClick = (path) => {
    if (path !== '/coming-soon') {
      navigate(path);
    }
  };

  return (
    <Wrapper>
      <Heading>Your Toolkit</Heading>
      <Description>
        A toolkit for when your mind won't quiet down and you just need a moment.
      </Description>
      <Grid>
        {toolkitData.map((tool, idx) => (
          <CardButton 
            key={tool.title} 
            onClick={() => handleCardClick(tool.path)} 
            aria-label={tool.title}
          >
            <CardImage>{tool.image}</CardImage>
            <CardTitle>{tool.title}</CardTitle>
          </CardButton>
        ))}
      </Grid>
    </Wrapper>
  );
};

export default YourTools; 