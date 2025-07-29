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

const DoodleCope = () => {
  return (
    <Wrapper>
      <Navbar />
      <Content>
        <Heading>"I Doodle Therefore I Cope" Sketch Corner</Heading>
        <Card>
          <Paragraph>
            <HighlightText>(for stress drawings, visual venting, creative letouts)</HighlightText>
          </Paragraph>
          
          <Paragraph>
            <HighlightText>I Doodle Therefore I Cope: A Starter Pack</HighlightText>
          </Paragraph>
          
          <Paragraph>
            You ever just… feel too much and too little at the same time? Like your brain's a traffic jam but your mouth forgot how to explain anything? That's when you doodle. Not because you're trying to make something beautiful or impressive—but because your hands know how to scream better than your voice right now.
          </Paragraph>
          
          <Paragraph>
            This isn't art class. This is damage control. You're not drawing to "create," you're drawing to survive. A sketch corner. A page. A screen. A back of a receipt. Anything you can mark without fear of being judged. That pen is not a tool—it's a lifeboat. And the page? The only place where things make sense for five damn minutes.
          </Paragraph>
          
          <SectionTitle>What Even Is Doodle Coping?</SectionTitle>
          <Paragraph>
            It's visual venting. It's a brain leak with ink. It's drawing the monster that's sitting on your chest because saying "I'm anxious" doesn't cut it. It's sketching whatever version of yourself is spiraling—sad blob, tired gremlin, existential stick figure with heavy eyebags—and letting it live on the page instead of in your head.
          </Paragraph>
          
          <Paragraph>
            You don't plan it. You don't pretty it up. You just let it spill. Sharp lines, shaky hands, weird shapes that look like your feelings but slightly mutated. It's not therapy, but it's close enough when you need it to be. Your pen becomes your emotional translator. No pressure. No polish. Just pure, honest chaos.
          </Paragraph>
          
          <SectionTitle>Ugly Drawing Club (of One)</SectionTitle>
          <Paragraph>
            You are the president. The only member. The MVP. The club where the uglier it looks, the more healing it becomes. There are no aesthetics here. Stress? Draw it as a melting cactus. Anxiety? A snake in a blender. Heartbreak? A cracked cup taped together with "please don't leave me" written on the side.
          </Paragraph>
          
          <Paragraph>
            Whatever shows up—draw it. Scribble it. Let your inner six-year-old make a comeback with wild, unchecked lines and zero self-awareness. It's not about being talented. It's about getting the mess out where you can see it. Witnessing it. Laughing at it. Maybe crying a little. But mostly just releasing.
          </Paragraph>
          
          <SectionTitle>Why It Helps (a.k.a. The Science Behind Scribbles)</SectionTitle>
          <Paragraph>
            When you move your hand across paper with focus, you activate fine motor skills and your visual-spatial reasoning—two brain systems that demand just enough attention to hijack your looped thoughts. It interrupts the spiral, gives your inner monologue something to chew on, and physically calms the chaos.
          </Paragraph>
          
          <Paragraph>
            Drawing also taps into what's called externalization. That's the fancy term for "getting things out of your head and putting them somewhere else." When your feelings become shapes, creatures, or blobs on a page, they stop being abstract. They become handleable. Ridiculous, even. And suddenly, the thing that was eating you alive is now a squiggly cat with horns and bad posture. You've made it real—and small—and yours.
          </Paragraph>
          
          <SectionTitle>What to Draw (If You're Too Fried to Think)</SectionTitle>
          <UnorderedList>
            <ListItem>Draw your stress as a creature. Give it shoes. Name it. Insult it.</ListItem>
            <ListItem>Sketch what your brain feels like right now. A storm? A void? A dying WiFi bar?</ListItem>
            <ListItem>Doodle a version of yourself that actually feels okay. Even if it's just a stick figure dancing.</ListItem>
            <ListItem>Make a comic of your meltdown. One panel. Two words. Peak catharsis.</ListItem>
            <ListItem>Redraw the same blob 27 times until it becomes a friend.</ListItem>
          </UnorderedList>
          
          <SectionTitle>Final Thoughts (From the Margins)</SectionTitle>
          <Paragraph>
            You don't need to post it. You don't need to keep it. You don't even need to like it. You just need to draw it out of you. Let your body say the things your voice can't. Let your pen process the stuff your brain is tired of carrying.
          </Paragraph>
          
          <Paragraph>
            And if all you can manage today is a shaky line or a circle that looks like regret? That still counts. You showed up to the page. You gave your feelings somewhere to land.
          </Paragraph>
          
          <Paragraph>
            So go ahead. Join the Ugly Drawing Club.<br/>No dues. No deadlines. Just you, a pen, and the will to cope with squiggles.
          </Paragraph>
        </Card>
      </Content>
    </Wrapper>
  );
};

export default DoodleCope; 