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

const HighlightText = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const EmotionalShower = () => {
  return (
    <Wrapper>
      <Navbar />
      <Content>
        <Heading>Emotionally Showering the Pain Away: A Starter Pack</Heading>
        <Card>
          <Paragraph>
            <HighlightText>This isn't a regular shower. This isn't your quick rinse between back-to-back responsibilities. This is <em>the</em> shower. The one you take when the vibes are off. When your brain is buzzing and your chest feels weird and everything's just a little too much. When the group chat is dry, your playlist hits too hard, and you catch yourself whispering "wtf is going on" to the showerhead.</HighlightText>
          </Paragraph>
          
          <Paragraph>
            You're not just getting clean. You're rinsing off the week. The semester. The microaggressions. The spirals. The random memory that popped up and ruined your entire mood for no reason. This is a main character moment. A quiet breakdown moment. A mini movie montage where the protagonist (you) is finally letting go.
          </Paragraph>
          
          <SectionTitle>What Even Is An Emotional Shower?</SectionTitle>
          <Paragraph>
            It's a therapy session with water pressure. It's a solo concert with no audience. It's where your walls fall away and your weirdest thoughts echo off the tile. Maybe you cry a little. Maybe you dramatically lip-sync to a heartbreak song like your imaginary ex broke up with you on a rainy street corner. Or maybe you just stand there, water hitting the back of your neck, completely still like you're buffering.
          </Paragraph>
          
          <Paragraph>
            You don't need a plan. You just need warm water, a long playlist, and no one knocking on the door asking how long you'll be. There's no time limit. No "right way" to do it. You shampoo like you're washing off bad vibes. You condition like it's the only thing holding you together. You stare into the abyss of the drain. It stares back.
          </Paragraph>
          
          <Paragraph>
            And somehow, by the time you turn the water off, you feel 7% more human.
          </Paragraph>
          
          <SectionTitle>The Playlist: Your Emotional Reboot Soundtrack</SectionTitle>
          <Paragraph>
            This isn't background music. This is curated emotional damage. These are the songs that hit a little too close. The ones you skip when you're in a good mood, but now? They hit like gospel. Heartbreak ballads even if you're not heartbroken. Soulful vocals that sound like crying in key. Songs where the drums feel like someone pacing in your brain.
          </Paragraph>
          
          <Paragraph>
            You're not just listening. You're feeling. You're mouthing the lyrics like it's a live audition. You're doing the wall lean. The shampoo-bottle mic solo. The slow head-tilt under the water like you're in a music video about grief and resilience and high school betrayal.
          </Paragraph>
          
          <Paragraph>
            It's not even about the lyrics half the time. It's the vibe. The ache. The quiet drama. The fact that one chord progression just gets you in a way no human being ever has.
          </Paragraph>
          
          <SectionTitle>Why It Works (For Real Though)</SectionTitle>
          <Paragraph>
            Scientifically speaking, hot water + music = instant nervous system reset. The heat loosens your muscles, calms your body, slows your heart rate. It tricks your brain into feeling safe, even if your thoughts are chaos. Add music that meets you emotionally where you are, and suddenly your feelings stop fighting for attention—they just... flow. Literally.
          </Paragraph>
          
          <Paragraph>
            The shower becomes a container. A space where no one can interrupt. You can cry, scream, sit on the floor, do a full TED talk to the faucet, and the water will keep running like, "Go ahead, I've got time." It's the one place where you can fall apart privately and come out smelling like grapefruit.
          </Paragraph>
          
          <Paragraph>
            Also, no one can hear you sing-cry. And that's healing.
          </Paragraph>
          
          <SectionTitle>Final Scene: Post-Shower You</SectionTitle>
          <Paragraph>
            Towel on. Hair wet. Skin warm. Eyes maybe a little red. But you're breathing easier. You feel just a little more in your body. Your thoughts are softer now. Less jagged. You might still be a little confused, still processing whatever spiral you were in before—but you're out of the fog. Back in motion. And your playlist? Still playing like your life has a score.
          </Paragraph>
          
          <Paragraph>
            You didn't fix everything in the shower. You weren't supposed to.<br/>You just let it all move through you for a minute.<br/>And sometimes, that's enough.
          </Paragraph>
        </Card>
      </Content>
    </Wrapper>
  );
};

export default EmotionalShower; 