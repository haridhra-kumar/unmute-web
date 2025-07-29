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

const OrderedList = styled.ol`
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

const FloorTime = () => {
  return (
    <Wrapper>
      <Navbar />
      <Content>
        <Heading>I Just Need to Lie on the Floor for a Bit: A Starter Pack</Heading>
        <Card>
          <Paragraph>
            <HighlightText>Sometimes you don't need a plan, a quote, or a deep conversation. You just need to lie on the floor. Face down. Staring at the ceiling. Starfished. Folded. Curled up like a croissant. Whatever the form, floor time is sacred. It's weirdly soothing, often dramatic, occasionally ridiculous, but always there when you need it. It doesn't solve anything, but it shifts something. Like pressing pause without asking for permission.</HighlightText>
          </Paragraph>
          
          <Paragraph>
            This isn't about being productive, healing, or "regulating emotions" in some textbook sense. It's about surrendering to the fact that gravity exists, and for once, letting it win. You hit the ground—not metaphorically, just literally—and your body says "Finally." It's not a meltdown. It's a reset.
          </Paragraph>
          
          <SectionTitle>So What Even Is Floor Time?</SectionTitle>
          <Paragraph>
            Floor time is the in-between. It's not a nap, but you might fall asleep. It's not exercise, but you might stretch once or twice. It's not a crisis, but it could be the prelude to one. More than anything, it's a full-body sigh. The ground is there. It's solid. It doesn't need you to be impressive or stable or okay. You just lie there, and for a while, that's enough.
          </Paragraph>
          
          <Paragraph>
            Some people lie still and breathe. Some throw a little pity party with snacks and a hoodie. Others roll into pretzel shapes and let their thoughts dissolve into the tiles. There's no right way to do it. You're not "doing" anything. That's the point.
          </Paragraph>
          
          <SectionTitle>What Happens During Floor Time (In Simple Human Terms)</SectionTitle>
          <Paragraph>
            You flop. Maybe you're in pajamas, or you're wearing yesterday's outfit for the third day in a row. Maybe you meant to lie down for five minutes and now it's an hour later and your cat is sitting on your head. You roll into weird positions, hug a pillow like it's your emotional support animal, and stare at nothing. You say things out loud like, "I can't do this," or "what is even happening," and the floor just listens in silence.
          </Paragraph>
          
          <Paragraph>
            Sometimes you cry. Not a full sob session, just a quiet leak of emotion like a broken faucet. Sometimes you blast music. Could be heartbreak anthems, raging chaos, or dramatic classical—whatever helps you feel slightly more human. And sometimes, you just listen to your own breathing and let your brain go totally blank, like a dead phone screen.
          </Paragraph>
          
          <Paragraph>
            And in that moment, you're not fixing anything. You're not escaping. You're just being. Which, in a world that demands constant doing, is kind of revolutionary.
          </Paragraph>
          
          <SectionTitle>Why Does the Cold Floor Feel So Weirdly Amazing?</SectionTitle>
          <Paragraph>
            Here's the sciencey bit (but don't worry—it's not boring, I swear). When your skin touches something cold, like a tile or marble floor, your nervous system gets a little wake-up call. This activates your vagus nerve, which is basically the body's built-in chill switch. Your heart rate slows, your breath deepens, and your whole system gets nudged into a calmer, more regulated state.
          </Paragraph>
          
          <Paragraph>
            Cold also forces your attention into the present. You suddenly notice your body: the chill against your back, the stiffness in your neck, the strange comfort of being grounded. It breaks the mental loops and spirals that were running wild five minutes ago. Instead of thinking about everything at once, you're just... lying there. Breathing. Feeling.
          </Paragraph>
          
          <Paragraph>
            The best part? Cold floors make you physically slow down. You're not pacing. You're not scrolling (okay, maybe a little). You're not even fidgeting that much. Cold gently forces stillness. Your muscles stop bracing. Your shoulders drop. And that's where the peace creeps in—not from forcing calm, but from letting go.
          </Paragraph>
          
          <Paragraph>
            So no, the floor isn't magic. But your body is. And the floor just helps it remember what calm feels like.
          </Paragraph>
          
          <SectionTitle>How to Floor (Yes, It's a Verb Now)</SectionTitle>
          <OrderedList>
            <ListItem>Pick a spot. Could be your room, your bathroom, your balcony—any flat surface that isn't covered in crumbs or mysterious spills. Bonus points if it's cool to the touch and slightly inconvenient for other people. That just makes it more powerful.</ListItem>
            <ListItem>Put on whatever you're already wearing. There's no dress code for floor time. Hoodie, boxers, blanket cape, dramatic robe—whatever feels right. Grab a pillow if you want, or just fold your arms under your head like a depressed philosopher.</ListItem>
            <ListItem>Then flop. Don't overthink it. Lie on your back. Curl into a ball. Roll around. Hug something. Stretch a little if your body asks for it. Play music that fits your mood—or don't. Cry if you need to. Laugh if you feel unhinged. Talk to the ceiling. Or just go totally silent and let yourself exist in that weird, neutral void where everything feels both pointless and oddly okay.</ListItem>
          </OrderedList>
          
          <Paragraph>
            There's no goal here. No time limit. No pressure to feel better. Sometimes it helps. Sometimes it doesn't. But it always gives you a moment of pause. A break. A breath.
          </Paragraph>
          
          <SectionTitle>Final Thoughts (From the Floor)</SectionTitle>
          <Paragraph>
            The floor is always there. It's been stepped on, spilled on, cried on—and yet, it never leaves. It doesn't expect anything from you. It doesn't require progress. It doesn't care if you're falling apart or just being dramatic. And sometimes, that's the most supportive thing of all.
          </Paragraph>
          
          <Paragraph>
            <HighlightText>So lie down. Do nothing. Be weird. Be quiet. Be full of feelings. Or feel absolutely nothing. You don't owe anyone a reason. You're allowed to exist like this. Just flat. Just still. Just you.<br/>The floor understands.</HighlightText>
          </Paragraph>
        </Card>
      </Content>
    </Wrapper>
  );
};

export default FloorTime; 