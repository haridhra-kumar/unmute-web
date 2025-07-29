import React from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import styled from "styled-components";
import MoodTracker from "../components/MoodTracker";

const DashboardWrapper = styled.div`
  min-height: 100vh;
  background: #f6fafb;
  display: flex;
  flex-direction: column;
`;

const GreetingSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 32vh;
`;

const Greeting = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  color: #232a3b;
  margin-bottom: 2.5rem;
  font-family: 'Rubik', 'Poppins', 'Nunito', Arial, sans-serif;
  text-align: center;
`;

const CardsRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1.5rem 2rem 1.5rem;

  @media (min-width: 900px) {
    flex-direction: row;
    gap: 2.5rem;
  }
`;

const Card = styled.div`
  background: ${({ $variant }) =>
    $variant === 'navy' ? '#232a3b' :
    $variant === 'lightblue' ? '#eaf0fa' :
    '#fff'};
  border-radius: 20px;
  box-shadow: 0 2px 16px rgba(122, 136, 168, 0.09);
  padding: 2.5rem 2rem;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  border-top: 6px solid ${props => props.$accent || '#7a88a8'};
  max-width: 100%;
`;

const InnerCard = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(122, 136, 168, 0.06);
  padding: 1.5rem 1rem;
  width: 100%;
`;

const CardTitle = styled.h2`
  font-size: 1.7rem;
  font-weight: 700;
  color: ${props => props.color || '#232a3b'};
  margin-bottom: 1rem;
  font-family: 'Rubik', 'Poppins', 'Nunito', Arial, sans-serif;
`;

const CardDesc = styled.p`
  color: #7a88a8;
  font-size: 1.13rem;
  font-weight: 500;
  margin-bottom: 0;
`;

const EmbeddedTracker = styled.div`
  margin-top: 1rem;
  scale: 0.94;
  transform-origin: top;
  width: 100%;
  min-height: 700px;
`;

const UserDashboard = () => {
  const { user } = useAuth();
  return (
    <DashboardWrapper>
      <Navbar />
      <GreetingSection>
        <Greeting>
          Hello{user?.name ? ", " : ""}{user?.name || "User"}!
        </Greeting>
      </GreetingSection>
      <CardsRow>
        <Card $accent="#7a88a8" $variant="navy" style={{ minHeight: '750px' }}>
          <CardTitle color="#fff">Mood Tracker</CardTitle>
          <InnerCard>
            <EmbeddedTracker>
              <MoodTracker compact={true} hideHeading={true} />
            </EmbeddedTracker>
          </InnerCard>
        </Card>
        <Card $accent="#ACECA1" $variant="lightblue">
          <CardTitle color="#1a7f37">Session Scheduler</CardTitle>
          <CardDesc style={{ color: '#7a88a8' }}>
            Easily schedule and manage your therapy sessions here. (Coming soon!)
          </CardDesc>
        </Card>
      </CardsRow>
    </DashboardWrapper>
  );
};

export default UserDashboard;
