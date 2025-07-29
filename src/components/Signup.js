import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Wrapper = styled.div`
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.lightMistGray};
`;

const Card = styled.div`
  background: #fff;
  padding: 2.5rem 2.2rem 2rem 2.2rem;
  border-radius: 14px;
  box-shadow: 0 2px 16px rgba(55, 55, 71, 0.08);
  min-width: 340px;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

const Title = styled.h2`
  font-size: 1.6rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  padding: 0.8em 1em;
  border: 1px solid ${({ theme }) => theme.colors.mutedSteelBlue};
  border-radius: 4px;
  font-size: 1rem;
  background: #f8f8f8;
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
`;

const SelectWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
`;

const SelectLabel = styled.label`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.mutedSteelBlue};
  font-weight: 500;
`;

const Select = styled.select`
  padding: 0.7em 1em;
  border: 2px solid ${({ theme, $role }) => $role === 'host' ? theme.colors.mutedSteelBlue : theme.colors.softAquamarine};
  border-radius: 20px;
  font-size: 1rem;
  background: ${({ theme }) => theme.colors.lightMistGray};
  color: ${({ theme }) => theme.colors.deepCharcoalNavy};
  font-weight: 600;
  outline: none;
  transition: border 0.2s;
`;

const Button = styled.button`
  background: ${({ theme }) => theme.colors.mutedSteelBlue};
  color: ${({ theme }) => theme.colors.lightMistGray};
  font-weight: 600;
  border-radius: 4px;
  padding: 0.8em 1.5em;
  border: none;
  font-size: 1rem;
  margin-top: 0.5rem;
  transition: background 0.2s, color 0.2s;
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

const validateEmail = email => /\S+@\S+\.\S+/.test(email);
const validatePassword = password => password.length >= 6;

const Signup = () => {
  const [role, setRole] = useState('user');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Clear success message after 3 seconds
  React.useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Client-side validation
    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      // Signup request
      const signupRes = await fetch('http://localhost:5001/api/auth/signup', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        mode: 'cors',
        body: JSON.stringify({ name, email, password, role })
      });

      const signupData = await signupRes.json();
      
      if (!signupData.success) {
        throw new Error(signupData.message || 'Signup failed. Please check the error details below.');
      }

      if (!signupRes.ok) {
        throw new Error('Server returned an error status');
      }

      // Show success message and navigate
      setSuccess('Account created successfully! Please check your email for verification.');
      toast.success('Account created successfully! Please check your email for verification.');

      // Auto-login after successful signup
      const loginRes = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        mode: 'cors',
        body: JSON.stringify({ email, password })
      });

      const loginData = await loginRes.json();

      if (!loginData.success) {
        throw new Error(loginData.message || 'Login after signup failed. Please try logging in manually.');
      }

      if (!loginRes.ok) {
        throw new Error('Server returned an error status');
      }

      // Store user data and navigate
      localStorage.setItem('token', loginData.token);
      localStorage.setItem('user', JSON.stringify(loginData.user));

      // Redirect with delay to show success message
      setTimeout(() => {
        if (loginData.user.role === 'host') {
          navigate('/host-dashboard');
        } else {
          navigate('/user-dashboard');
        }
      }, 1500);

    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      console.error('Signup error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Wrapper>
      <Card as="form" onSubmit={handleSubmit}>
        <Title>Sign Up</Title>
        {error && <Error>{error}</Error>}
        <Input type="text" placeholder="Full Name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
        <Input type="email" placeholder="Email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
        <Input type="password" placeholder="Password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} />
        <SelectWrapper>
          <SelectLabel>Sign up as:</SelectLabel>
          <Select value={role} $role={role} onChange={e => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="host">Counselor (Host)</option>
          </Select>
        </SelectWrapper>
        <Button type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Sign Up'}</Button>
        <Switch>
          Already have an account? <Link to="/login">Log in</Link>
        </Switch>
      </Card>
    </Wrapper>
  );
};

export default Signup; 