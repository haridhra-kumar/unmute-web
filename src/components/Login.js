import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Page = styled.div`
  min-height: 80vh;
  display: flex;
  align-items: stretch;
  justify-content: center;
  background: ${({ theme }) => theme.colors.lightMistGray};
  border-radius: 18px;
  box-shadow: 0 2px 24px rgba(55, 55, 71, 0.07);
  margin: 2rem auto;
  max-width: 900px;
  overflow: hidden;
`;

const Left = styled.div`
  flex: 1.1;
  background: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3.5rem 2.5rem 3.5rem 2.5rem;
`;

const Right = styled.div`
  flex: 1;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.mutedSteelBlue} 0%, ${({ theme }) => theme.colors.softAquamarine} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Illustration = styled.div`
  width: 90%;
  height: 340px;
  background: #e0e7ef;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.2rem;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  box-shadow: 0 2px 16px rgba(55, 55, 71, 0.08);
`;

const IllustrationImg = styled.img`
  width: 90%;
  height: 340px;
  object-fit: cover;
  border-radius: 18px;
  box-shadow: 0 2px 16px rgba(55, 55, 71, 0.08);
`;

const Title = styled.h2`
  font-size: 2.1rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.div`
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-size: 1.08rem;
  margin-bottom: 2.2rem;
`;

const Input = styled.input`
  padding: 0.8em 1em;
  border: 1.5px solid ${({ theme }) => theme.colors.mutedSteelBlue};
  border-radius: 6px;
  font-size: 1rem;
  background: #f8f8f8;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 1.1rem;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.2rem;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  gap: 0.5em;
`;

const Checkbox = styled.input`
  accent-color: ${({ theme }) => theme.colors.mutedSteelBlue};
`;

const Forgot = styled(Link)`
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-size: 0.98rem;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const Button = styled.button`
  background: ${({ theme }) => theme.colors.mutedSteelBlue};
  color: ${({ theme }) => theme.colors.lightMistGray};
  font-weight: 600;
  border-radius: 6px;
  padding: 0.9em 1.5em;
  border: none;
  font-size: 1.1rem;
  margin-bottom: 1.2rem;
  transition: background 0.2s, color 0.2s;
  width: 100%;
  &:hover {
    background: ${({ theme }) => theme.colors.deepCharcoalNavy};
    color: ${({ theme }) => theme.colors.softAquamarine};
  }
`;

const Switch = styled.div`
  text-align: center;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
`;

const Error = styled.div`
  color: #d32f2f;
  background: #fff0f0;
  border-radius: 4px;
  padding: 0.5em 1em;
  font-size: 0.98rem;
  margin-bottom: 0.5rem;
`;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Check if user is already logged in
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      const userData = JSON.parse(user);
      if (userData.role === 'host') {
        navigate('/host-dashboard');
      } else {
        navigate('/user-dashboard');
      }
    }
  }, [navigate]);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Client-side validation
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        mode: 'cors',
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Login failed.');
      }

      if (!res.ok) {
        throw new Error('Server returned an error status');
      }

      // Check if user is verified
      if (!data.data.user.isVerified) {
        throw new Error('Please verify your email address first.');
      }

      // Store user data
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Show success message and redirect
      toast.success('Login successful!');
      
      // Redirect to appropriate dashboard
      if (data.user.role === 'host') {
        navigate('/host-dashboard');
      } else {
        navigate('/user-dashboard');
      }

    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Left>
        <Title>Welcome to Unmute</Title>
        <Subtitle>Hey, welcome back to your special place</Subtitle>
        {error && <Error>{error}</Error>}
        <form onSubmit={handleSubmit}>
          <Input type="email" placeholder="Email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
          <Input type="password" placeholder="Password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} />
          <Row>
            <CheckboxLabel>
              <Checkbox type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
              Remember me
            </CheckboxLabel>
            <Forgot to="#">Forgot Password?</Forgot>
          </Row>
          <Button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</Button>
        </form>
        <Switch>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </Switch>
      </Left>
      <Right>
        <IllustrationImg src="/loginimg.jpg" alt="Login Illustration" />
      </Right>
    </Page>
  );
};

export default Login; 