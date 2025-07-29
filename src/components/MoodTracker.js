import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { subDays, startOfMonth, endOfMonth, addMonths, subMonths } from 'date-fns';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const moods = [
  { name: 'Happy', color: '#FFD36E', emoji: '😊', vibe: 'Sunlit joy. Feels like mango juice and clean bedsheets.' },
  { name: 'Sad', color: '#B0AAC2', emoji: '🙁', vibe: 'That cloudy sky before rain hits. Subtle and soft.' },
  { name: 'Angry', color: '#F45B69', emoji: '😠', vibe: 'Flushed cheeks, clenched teeth. Punchy but not cartoonish.' },
  { name: 'Calm', color: '#A8D5BA', emoji: '😌', vibe: 'Minty stillness. Feels like silence in a warm room.' },
  { name: 'Neutral', color: '#E6E6E6', emoji: '😐', vibe: 'Background static. Neither here nor there.' },
  { name: 'Confused', color: '#C9D6FF', emoji: '😵', vibe: 'Blur filter energy. Nothing\'s clicking, but you\'re still online.' },
  { name: 'Socially Drained', color: '#D4A5A5', emoji: '😩', vibe: 'The hangover after too many interactions.' },
  { name: 'Delulu', color: '#FFB7F3', emoji: '💫', vibe: 'Rose-tinted chaos. Reality? We don\'t know her.' },
  { name: 'Just "???"', color: '#B5B2C2', emoji: '❓', vibe: 'Dusty lilac-gray — pretty confusion with a side of existential dread.' },
  { name: 'Disassociated', color: '#CFE0E8', emoji: '😶‍🌫️', vibe: 'Like looking at life through a fogged-up window.' },
  { name: 'Motivated', color: '#ACECA1', emoji: '🚀', vibe: 'Greenlight vibes. Coffee kicked in. Lists are getting ticked.' },
  { name: 'Funn', color: '#FFA9A3', emoji: '😂', vibe: 'Giggly, impulsive, slightly unhinged joy.' },
  { name: 'Feeling Fishy?', color: '#B2F7EF', emoji: '🐟', vibe: 'Something\'s off but you\'re not sure what.' },
];

const Container = styled.div`
  max-width: ${({ $compact }) => ($compact ? '98%' : '1100px')};
  margin: 1.5rem auto;
  padding: ${({ $compact }) => ($compact ? '1.5rem' : '2.5rem')};
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Heading = styled.h2`
  grid-column: 1 / -1;
  text-align: center;
  font-size: 1.8rem;
`;

const MoodOptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  justify-content: center;
  margin-bottom: 1.2rem;
  width: 100%;
`;

const MoodButton = styled.button`
  background: ${({ color, $active }) => ($active ? color : '#f2f2f2')};
  border: ${({ $active }) => ($active ? '2px solid #444' : '1px solid #ccc')};
  border-radius: 50%;
  width: 64px;
  height: 64px;
  font-size: 2.1rem;
  cursor: pointer;
  transition: 0.2s;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Tooltip = styled.div`
  position: absolute;
  bottom: -55px;
  left: 50%;
  transform: translateX(-50%);
  background: #333;
  color: white;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  font-size: 0.75rem;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
  z-index: 5;

  ${MoodButton}:hover & {
    opacity: 1;
  }
`;

const NoteInput = styled.textarea`
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 0.85rem;
`;

const SaveBtn = styled.button`
  background: #4caf50;
  color: white;
  font-weight: bold;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  margin-top: 0.5rem;
  font-size: 0.9rem;
`;

const ResultCard = styled.div`
  text-align: center;
  padding: 0.8rem;
  border-radius: 12px;
  background-color: ${({ color }) => color};
  color: #333;
  font-size: 0.9rem;
`;

const VibeText = styled.p`
  margin-top: 0.4rem;
  font-style: italic;
`;

const ChartWrapper = styled.div`
  width: 100%;
  height: ${({ compact }) => (compact ? '160px' : '200px')};
`;

const HeatmapWrapper = styled.div`
  width: 100%;
`;

const LegendStrip = styled.div`
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  font-size: 0.8rem;
  color: #555;
`;

const MoodTracker = ({ compact = false, hideHeading = false }) => {
  const { user } = useAuth();
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  console.log('user:', user);
  console.log('selectedMood:', selectedMood);
  console.log('history:', history);

  // Fetch mood history for user
  useEffect(() => {
    if (!user || !user._id) return;
    setLoading(true);
    api.get(`/mood/${user._id}`)
      .then(res => {
        if (res.data.success) setHistory(res.data.entries);
      })
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, [user]);

  // Check if today's mood is already logged
  const today = new Date().toISOString().slice(0, 10);
  const alreadyLogged = history.some(h => h.date === today);

  const handleSubmit = async () => {
    console.log('handleSubmit called');
    if (!selectedMood) {
      console.log('No mood selected');
      return;
    }
    if (!user || !user._id) {
      console.log('No user or user._id');
      return;
    }
    setLoading(true);
    setFeedback('');
    try {
      const entry = {
        userId: user._id,
        moodName: selectedMood.name,
        emoji: selectedMood.emoji,
        color: selectedMood.color,
        vibe: selectedMood.vibe,
        note,
        date: new Date().toISOString().slice(0, 10),
      };
      console.log('POST /mood entry:', entry);
      const res = await api.post('/mood', entry);
      console.log('POST /mood response:', res.data);
      setFeedback("Today's mood saved!");
      setSubmitted(true);
      setNote('');
      // Refresh history
      const getRes = await api.get(`/mood/${user._id}`);
      if (getRes.data.success) setHistory(getRes.data.entries);
    } catch (err) {
      console.log('POST /mood error:', err);
      if (err.response?.status === 409) {
        setFeedback("You've already logged today's mood.");
      } else {
        setFeedback('Failed to save mood.');
      }
    } finally {
      setLoading(false);
    }
  };

  const moodData = moods.map((mood) => {
    const count = history.filter((h) => h.name === mood.name).length;
    return { name: mood.name, value: count, color: mood.color };
  }).filter((d) => d.value > 0);

  const heatmapData = history.map((h) => ({ date: h.date, count: 1, mood: h.name }));

  const getColor = (value) => {
    if (!value || !value.mood) return '#eee';
    const mood = moods.find((m) => m.name === value.mood);
    return mood ? mood.color : '#ccc';
  };

  return (
    <Container $compact={compact}>
      {!hideHeading && <Heading>Mood Tracker</Heading>}
      <div>
        <MoodOptions>
          {moods.map((mood) => (
            <MoodButton
              key={mood.name}
              onClick={() => setSelectedMood(mood)}
              $active={selectedMood?.name === mood.name}
              color={mood.color}
              disabled={alreadyLogged}
            >
              {mood.emoji}
              <Tooltip>{mood.name}: {mood.vibe}</Tooltip>
            </MoodButton>
          ))}
        </MoodOptions>
        <NoteInput
          rows="2"
          placeholder="Write a note about today..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          disabled={alreadyLogged}
        />
        <SaveBtn onClick={handleSubmit} disabled={alreadyLogged || loading}>
          {alreadyLogged ? "Saved" : loading ? "Saving..." : "Save"}
        </SaveBtn>
        {feedback && <ResultCard color={selectedMood?.color || '#ACECA1'}>{feedback}</ResultCard>}
        {submitted && selectedMood && !alreadyLogged && (
          <ResultCard color={selectedMood.color}>
            <p><strong>{selectedMood.emoji} {selectedMood.name}</strong></p>
            <p>{note ? `"${note}"` : 'No note added.'}</p>
            <VibeText>{selectedMood.vibe}</VibeText>
          </ResultCard>
        )}
      </div>

      <ChartWrapper compact={compact}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={moodData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={compact ? 60 : 70}
              label={({ name }) => name}
            >
              {moodData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <HeatmapWrapper>
        <CalendarHeatmap
          startDate={startOfMonth(subMonths(new Date(), 1))}
          endDate={endOfMonth(addMonths(new Date(), 1))}
          values={heatmapData}
          classForValue={(value) => `color-scale`}
          tooltipDataAttrs={(value) => {
            if (!value || !value.date) return null;
            return {
              'data-tip': `${value.date} - ${value.mood}`,
              style: { backgroundColor: getColor(value) }
            };
          }}
          showWeekdayLabels={false}
          gutterSize={3}
          transformDayElement={(el, value) => {
            const color = getColor(value);
            return React.cloneElement(el, {
              style: {
                fill: color,
                rx: 4,
                ry: 4,
              },
            });
          }}
        />
      </HeatmapWrapper>

      <LegendStrip>
        {moods.slice(0, 6).map((m) => (
          <span key={m.name}>{m.emoji} {m.name}</span>
        ))}
        <span>...</span>
      </LegendStrip>
    </Container>
  );
};

export default MoodTracker; 