import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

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

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    role: 'user',
  });
  const { name, email, password, passwordConfirm, role } = formData;
  const navigate = useNavigate();
  const { register, loading, error } = useAuth();
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormError('');
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckbox = (e) => {
    setFormError('');
    setFormData({
      ...formData,
      role: e.target.checked ? 'host' : 'user',
    });
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccess('');
    if (!name || !email || !password || !passwordConfirm) {
      setFormError('All fields are required.');
      return;
    }
    if (!validateEmail(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }
    if (password !== passwordConfirm) {
      setFormError("Passwords don't match!");
      return;
    }
    const res = await register(name, email, password, role);
    if (res.success) {
      setSuccess('Account created! Please log in.');
      setTimeout(() => navigate('/login'), 1500);
    } else {
      setFormError(res.message);
    }
  };

  return (
    <Page>
      <Left>
        <Title>Create your account</Title>
        {formError && <Error>{formError}</Error>}
        {success && <div style={{ color: 'green', marginBottom: '1rem' }}>{success}</div>}
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            name="name"
            placeholder="Full Name"
            value={name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          <Input
            type="password"
            name="password"
            placeholder="Password (min 8 characters)"
            value={password}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={8}
            required
          />
          <Input
            type="password"
            name="passwordConfirm"
            placeholder="Confirm Password"
            value={passwordConfirm}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={8}
            required
          />
          <Row style={{ width: '100%', marginBottom: '1.2rem' }}>
            <CheckboxLabel>
              <Checkbox
                type="checkbox"
                checked={role === 'host'}
                onChange={handleCheckbox}
              />
              Register as a host
            </CheckboxLabel>
          </Row>
          <Button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</Button>
        </form>
        <Switch>
          Already have an account? <Link to="/login">Sign In</Link>
        </Switch>
      </Left>
      <Right>
        <IllustrationImg src="/loginimg.jpg" alt="Register Illustration" />
      </Right>
    </Page>
  );
};

export default Register;
