import React from 'react';
import styled from 'styled-components';
import Navbar from '../components/Navbar';

const Wrapper = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.softAquamarine};
  display: flex;
  flex-direction: column;
`;

const Content = styled.div`
  flex: 1;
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
  font-size: 1.13rem;
  line-height: 1.7;
`;

const Paragraph = styled.p`
  margin-bottom: 1.5rem;
  text-align: justify;
`;

const SectionTitle = styled.h4`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin: 2rem 0 1rem 0;
`;

const UnorderedList = styled.ul`
  margin: 1rem 0;
  padding-left: 1.5rem;
`;

const ListItem = styled.li`
  margin-bottom: 0.8rem;
  text-align: justify;
`;

const HighlightText = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const DistractMe = () => {
  return (
    <Wrapper>
      <Navbar />
      <Content>
        <Heading>"Distract Me Before I Spiral, Please" Kit</Heading>
        <Card>
          <Paragraph>
            <HighlightText>(for random tasks, impulsive thought busters, silly resets)</HighlightText>
          </Paragraph>
          
          <Paragraph>
            Sometimes your brain won't shut up. It's overthinking. Overplaying. Creating whole disaster scenarios like it's trying to win an award. And you? You don't need advice. You don't need a fix. You just need distraction. The dumber, the better.
          </Paragraph>
          
          <Paragraph>
            This is not a plan. It's a derailment strategy. You're not trying to solve the spiral—you're trying to knock your brain off its overthinking track long enough to breathe again. You don't need mindfulness. You need a goose video. You don't need reflection. You need to chew ice like you're mad at it.
          </Paragraph>
          
          <SectionTitle>What Is This Kit Actually For?</SectionTitle>
          <Paragraph>
            It's for when you feel the spiral coming. When your brain starts pacing and your thoughts get tangled. When you don't want to sit with your feelings because they're being too dramatic and rude. You're not ignoring the problem. You're just giving it time to chill out in the background while you do something ridiculous with a paperclip or stare at the wall like it's art.
          </Paragraph>
          
          <Paragraph>
            This is for when you're this close to texting someone you shouldn't. Or googling something you'll regret. Or making a life decision based entirely on sleep deprivation and vibes.
          </Paragraph>
          
          <SectionTitle>Approved Activities for Spiral Interruption</SectionTitle>
          <UnorderedList>
            <ListItem>Chew ice. Don't ask why. Just do it. Texture and crunch override brain noise.</ListItem>
            <ListItem>Reorganize your bookshelf by vibes not genre. "Books that feel like autumn." "Books for when I want to feel unhinged." Give your shelf a moodboard.</ListItem>
            <ListItem>Pretend you're hosting a cooking show while making Maggi. Narrate every move like you're being watched by 12 million viewers and Gordon Ramsay himself.</ListItem>
            <ListItem>Watch ants. Like, actually. Find a trail and get invested. Who are they? Where are they going? Are they okay?</ListItem>
            <ListItem>Play dress-up with clothes you haven't worn in months. No purpose. Just chaos. Try on outfits like it's a montage from a teen movie.</ListItem>
            <ListItem>Google something completely useless. Like "why do geese scream" or "can you mail a potato." Let the internet remind you how weird the world is.</ListItem>
            <ListItem>Name all the objects in the room using wrong words on purpose. That's not a chair. That's a butt shelf. Welcome to absurdity.</ListItem>
            <ListItem>Make a really bad playlist. Like songs to cry to while eating toast in the dark. Play it. Feel powerful.</ListItem>
          </UnorderedList>
          
          <SectionTitle>Why Does This Actually Help?</SectionTitle>
          <Paragraph>
            Because your brain is wired to chase patterns, chase problems, chase every possible threat—even if the threat is just a memory from three years ago or something that hasn't even happened. But when you interrupt that loop with something random, playful, or deeply dumb, your brain gets thrown off its groove. It stops running the simulation and starts paying attention to the moment again.
          </Paragraph>
          
          <Paragraph>
            It's called cognitive interference—basically, you give your mind a task it didn't expect, and that distraction breaks the loop. It's like tripping over your own shoelaces mid-anxiety sprint.
          </Paragraph>
          
          <Paragraph>
            So no, organizing your sock drawer by emotional damage levels won't cure anything. But it might be just enough to keep you from spiraling deeper. And sometimes, that's all you need.
          </Paragraph>
          
          <SectionTitle>Final Note</SectionTitle>
          <Paragraph>
            This kit isn't deep. It isn't wise. It's not even that useful in the long run. But in the moment? It gives you a lifeline. Something weird. Something offbeat. Something real enough to remind you: you're still here. Still capable of laughing at dumb stuff. Still interruptible.
          </Paragraph>
          
          <Paragraph>
            So the next time your brain goes rogue, pick an item. Get irrational. Get silly. Distract first. Feel later.<br/>You can spiral eventually.<br/>Just… not right now.
          </Paragraph>
        </Card>
      </Content>
    </Wrapper>
  );
};

export default DistractMe; 