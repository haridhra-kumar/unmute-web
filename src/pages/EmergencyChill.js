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

const EmergencyChill = () => {
  return (
    <Wrapper>
      <Navbar />
      <Content>
        <Heading>Emergency Chill Button Guide</Heading>
        <Card>
          <Paragraph>
            <HighlightText>(for crisis moments, panic attacks, impulsive thoughts)</HighlightText>
          </Paragraph>
          
          <Paragraph>
            <HighlightText>Emergency Chill Button: A Starter Pack</HighlightText>
          </Paragraph>
          
          <Paragraph>
            This is for when your brain decides to go full apocalypse mode without warning. When your heart is racing, your hands are shaking, and your thoughts are speedrunning disaster scenarios like it's the Olympics of existential dread. You're not okay, and you're also not in the mood for a TED Talk. You don't need someone to say "just breathe." You need a button. A metaphorical eject button. A "pause life" switch. A hard reboot for your whole damn soul.<br/>That's what this is. Not a cure. Not a fix. Just a guide for what to do instead of spiraling into the void.
          </Paragraph>
          
          <SectionTitle>Step One: Identify the Trigger (aka Spot the Chaos Gremlin)</SectionTitle>
          <Paragraph>
            You don't need to overanalyze. You just need to name the thing. Is it something someone said? A mistake? A memory? A random comment that hit too hard? Did your routine break? Did you not eat all day and now your body thinks you're dying?
          </Paragraph>
          
          <Paragraph>
            Name the feeling like it's a villain in your life:
          </Paragraph>
          
          <UnorderedList>
            <ListItem>"Oh, hello again, Rejection Sensitivity."</ListItem>
            <ListItem>"Ah yes, classic 'I'm-A-Failure' narrative arc, back for Season 9."</ListItem>
            <ListItem>"This panic? Brought to you by one vague text and a low blood sugar dip."</ListItem>
          </UnorderedList>
          
          <Paragraph>
            Giving it a name doesn't make it go away. But it shrinks it. Makes it external. Something you can face. Something you can talk back to. Something you can say: "You don't get to drive right now."
          </Paragraph>
          
          <SectionTitle>Step Two: Put the Trigger to Rest (or Just RIP It Dramatically)</SectionTitle>
          <Paragraph>
            Now that you've named the gremlin, it's time to neutralize it. You can't erase the feeling, but you can bury the drama. Here's how:
          </Paragraph>
          
          <UnorderedList>
            <ListItem>Write it down like a note to your villain: "Dear Overthinking, you are not invited to today's chaos. Kindly sit down."</ListItem>
            <ListItem>Draw it. Literally sketch the emotion like it's a character in a comic. Anxiety with 10 eyes and bad posture? Do it. Then scribble it out. RIP, demon.</ListItem>
            <ListItem>Speak out loud: "I see you. You're valid. But you don't get to take the mic tonight."</ListItem>
            <ListItem>Picture it shrinking. Not disappearing. Just becoming background noise. Like bad elevator music. Still playing. But not ruining your vibe.</ListItem>
          </UnorderedList>
          
          <Paragraph>
            This isn't denial. This is containment. Emotional triage. Not everything deserves a full breakdown. Some thoughts just need to be acknowledged, given a tiny funeral, and left behind like old memes.
          </Paragraph>
          
          <SectionTitle>Step Three: Press the Button (Literally or Figuratively)</SectionTitle>
          <Paragraph>
            Now we interrupt your regularly scheduled meltdown with an emergency chill button—aka a real action you can take right now to anchor yourself. Not to fix everything. Just to get your body and brain back into the same timeline.
          </Paragraph>
          
          <UnorderedList>
            <ListItem>Grab something cold. Ice cube. Water bottle. Sink water. Shock your senses back online.</ListItem>
            <ListItem>Say five ridiculous things you can see. ("That chair looks like it pays taxes.")</ListItem>
            <ListItem>Put your hands under running water and pretend it's washing the panic off.</ListItem>
            <ListItem>Sit on the floor. Literally. Gravity helps. Your body listens.</ListItem>
            <ListItem>Text someone random: "Send me a meme. Don't ask why."</ListItem>
            <ListItem>Put a finger to your pulse and count to 10 like you're a doctor in a dramatic medical series.</ListItem>
            <ListItem>Lie down and narrate your own life in a neutral tone. "I am currently losing it, but with flair. I will recover shortly."</ListItem>
          </UnorderedList>
          
          <Paragraph>
            Pick anything that brings you back. Not to peace. Just to presence. You're not escaping the moment—you're interrupting the spiral long enough to breathe again.
          </Paragraph>
          
          <SectionTitle>Why This Works?</SectionTitle>
          <Paragraph>
            When you name a feeling, you activate the verbal centers of your brain—which pulls power away from the emotional storm centers. When you engage your senses—cold, texture, sound—you activate the thalamus, which helps redirect the flood of internal signals.<br/>In short: your brain is like a tab overload browser. This kit doesn't "close" the tabs. It just force-refreshes the one you're stuck in. And that gives you space to function again.
          </Paragraph>
          
          <SectionTitle>Final Thought (Before the Spiral Loops Back)</SectionTitle>
          <Paragraph>
            The chill button isn't a cure. It's a glitch. A loophole. A way to say "not right now" to the chaos until you're ready to face it with a little more power and a little less panic. You don't need to be okay. You just need to buy yourself 10 more minutes of okay-ish.<br/>So press the button. Name the thing. Mourn it if you must.<br/>And remember: you've survived 100% of your worst days.<br/>You're not failing. You're just buffering.
          </Paragraph>
        </Card>
      </Content>
    </Wrapper>
  );
};

export default EmergencyChill; 