import React, { useState } from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 80vh;
  background: ${({ theme }) => theme.colors.lightMistGray};
  padding: 3rem 1rem 2rem 1rem;
`;

const Heading = styled.h1`
  font-size: 2.2rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 2rem;
`;

const Section = styled.div`
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(55, 55, 71, 0.07);
  padding: 2rem 1.5rem;
  margin-bottom: 2.5rem;
`;

const Subheading = styled.h2`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-weight: 700;
  margin-bottom: 1.2rem;
`;

const SlotList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1rem 0 0 0;
`;

const Slot = styled.li`
  background: ${({ theme }) => theme.colors.softAquamarine};
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  border-radius: 8px;
  padding: 0.7rem 1.2rem;
  margin-bottom: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Button = styled.button`
  background: ${({ theme }) => theme.colors.mutedSteelBlue};
  color: ${({ theme }) => theme.colors.lightMistGray};
  border: none;
  border-radius: 4px;
  padding: 0.4em 1em;
  font-weight: 600;
  margin-left: 0.7em;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: ${({ theme }) => theme.colors.deepCharcoalNavy};
    color: ${({ theme }) => theme.colors.softAquamarine};
  }
`;

const BookingCard = styled.div`
  background: ${({ theme }) => theme.colors.softAquamarine};
  border-radius: 10px;
  padding: 1.2rem 1rem;
  margin-bottom: 1.2rem;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const NoteInput = styled.textarea`
  width: 100%;
  min-height: 60px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.mutedSteelBlue};
  padding: 0.7em 1em;
  font-size: 1rem;
  margin-bottom: 0.7rem;
`;

const DateInput = styled.input`
  padding: 0.6em 1em;
  border: 1px solid ${({ theme }) => theme.colors.mutedSteelBlue};
  border-radius: 4px;
  font-size: 1rem;
  margin-right: 0.7em;
`;

const HostDashboard = () => {
  const [date, setDate] = useState('');
  const slots = [
    { id: 1, time: '2024-06-25 10:00', booked: false },
    { id: 2, time: '2024-06-25 14:00', booked: true },
  ];
  const bookings = [
    { id: 1, user: 'Alice', time: '2024-06-25 14:00', problem: 'Feeling anxious about exams.' },
  ];
  const [notes, setNotes] = useState('');

  return (
    <Wrapper>
      <Heading>Host Dashboard</Heading>
      <Section>
        <Subheading>Set Your Availability</Subheading>
        <form style={{ marginBottom: '1.2rem' }} onSubmit={e => e.preventDefault()}>
          <DateInput
            type="datetime-local"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
          <Button>Add Slot</Button>
        </form>
        <SlotList>
          {slots.map(slot => (
            <Slot key={slot.id}>
              {slot.time} {slot.booked && <span>(Booked)</span>}
              <Button>Edit</Button>
              <Button>Delete</Button>
            </Slot>
          ))}
        </SlotList>
      </Section>
      <Section>
        <Subheading>Booking Requests</Subheading>
        {bookings.map(booking => (
          <BookingCard key={booking.id}>
            <div><b>User:</b> {booking.user}</div>
            <div><b>Time:</b> {booking.time}</div>
            <div><b>Problem:</b> {booking.problem}</div>
            <Button>Accept</Button>
            <Button>Decline</Button>
          </BookingCard>
        ))}
      </Section>
      <Section>
        <Subheading>Session Follow-up Notes</Subheading>
        <NoteInput
          placeholder="Write your follow-up notes here..."
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />
        <Button>Save Notes</Button>
      </Section>
    </Wrapper>
  );
};

export default HostDashboard; 