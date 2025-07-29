import React, { useState, useEffect } from 'react';
import styled, { useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { login as authLogin } from '../context/AuthContext';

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

const Error = styled.div`
  color: #d32f2f;
  background: #fff0f0;
  border-radius: 4px;
  padding: 0.5em 1em;
  font-size: 0.98rem;
  margin-bottom: 0.5rem;
`;

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const theme = useTheme();
  const { user, login } = useAuth();

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (loading) return;
    setError('');
    
    // Input validation
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    
    setLoading(true);
    console.log('Attempting admin login for:', email);
    
    try {
      // Use the login function from AuthContext with isAdmin flag
      const loginSuccess = await login(email, password, true);
      
      if (loginSuccess) {
        console.log('Admin login successful, redirecting...');
        setError('');
        navigate('/admin-dashboard', { replace: true });
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } catch (err) {
      console.error('Login error:', {
        message: err.message,
        response: {
          status: err.response?.status,
          data: err.response?.data,
          headers: err.response?.headers
        },
        stack: err.stack
      });
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('User state changed:', user);
    if (user && user.role === 'admin') {
      console.log('User is admin, redirecting to dashboard...');
      navigate('/admin-dashboard', { replace: true });
    } else {
      console.log('User not authenticated or not an admin');
    }
  }, [user, navigate]);

  return (
    <Page theme={theme}>
      <Left>
        <Title>Admin Login</Title>
        <form onSubmit={handleSubmit}>
          {error && <Error>{error}</Error>}
          <Input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={e => { setEmail(e.target.value); setError(''); }}
            autoComplete="email"
          />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={e => { setPassword(e.target.value); setError(''); }}
            autoComplete="current-password"
            style={{ marginBottom: '0.5rem' }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            style={{
              marginBottom: '1.1rem',
              background: 'none',
              border: 'none',
              color: theme.colors.mutedSteelBlue,
              cursor: 'pointer',
              fontSize: '0.98rem',
              padding: 0,
              display: 'block',
            }}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? 'Hide' : 'Show'} Password
          </button>
          <Button type="submit" disabled={loading}>{loading ? 'Signing In...' : 'Sign In'}</Button>
        </form>
      </Left>
      <Right theme={theme}>
        <IllustrationImg src="/iconname.png" alt="Admin Login" />
      </Right>
    </Page>
  );
};

export default AdminLogin; 