import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { ToastContainer } from 'react-toastify';
import { AnimatePresence } from 'framer-motion';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OurMotive from './components/OurMotive';
import OurPsychologists from './components/OurPsychologists';
import Features from './components/Features';
import Footer from './components/Footer';
import WhyUnmute from './components/WhyUnmute';
import OurStory from './components/OurStory';
import MissionVision from './components/MissionVision';
import MeetTheTeam from './components/MeetTheTeam';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import PageTransition from './components/PageTransition';
import Schedule from './pages/Schedule';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminPrivateRoute from './components/AdminPrivateRoute';
import './App.css';

const theme = {
  colors: {
    deepCharcoalNavy: '#373747',
    mutedSteelBlue: '#7a88a8',
    softAquamarine: '#c2d9d8',
    lightMistGray: '#edf2f2',
    indigo: {
      50: '#eef2ff',
      100: '#e0e7ff',
      200: '#c7d2fe',
      300: '#a5b4fc',
      400: '#818cf8',
      500: '#6366f1',
      600: '#4f46e5',
      700: '#4338ca',
      800: '#3730a3',
      900: '#312e81',
    },
  },
  fonts: {
    heading: 'Poppins, Rubik, Nunito, Arial, sans-serif',
    body: 'Poppins, Rubik, Nunito, Arial, sans-serif',
  },
};

const Services = lazy(() => import('./pages/Services'));
const FAQs = lazy(() => import('./pages/FAQs'));
const YourTools = lazy(() => import('./pages/YourTools'));
const JoinUs = lazy(() => import('./pages/JoinUs'));
const FloorTime = lazy(() => import('./pages/FloorTime'));
const EmotionalShower = lazy(() => import('./pages/EmotionalShower'));
const DistractMe = lazy(() => import('./pages/DistractMe'));
const DoodleCope = lazy(() => import('./pages/DoodleCope'));
const EmergencyChill = lazy(() => import('./pages/EmergencyChill'));

// Main App component with all routes
const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <Navbar />
            <main>
              <HeroSection />
              <OurMotive />
              <OurPsychologists />
              <Features />
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/about/why-unmute" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <WhyUnmute />
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/about/our-story" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <OurStory />
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/about/mission-vision" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <MissionVision />
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/about/meet-the-team" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <MeetTheTeam />
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/services" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <Suspense fallback={<div>Loading...</div>}><Services /></Suspense>
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/faqs" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <Suspense fallback={<div>Loading...</div>}><FAQs /></Suspense>
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/your-tools" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <Suspense fallback={<div>Loading...</div>}><YourTools /></Suspense>
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/floor-time" element={
          <PageTransition>
            <Suspense fallback={<div>Loading...</div>}><FloorTime /></Suspense>
          </PageTransition>
        } />
        <Route path="/emotional-shower" element={
          <PageTransition>
            <Suspense fallback={<div>Loading...</div>}><EmotionalShower /></Suspense>
          </PageTransition>
        } />
        <Route path="/distract-me" element={
          <PageTransition>
            <Suspense fallback={<div>Loading...</div>}><DistractMe /></Suspense>
          </PageTransition>
        } />
        <Route path="/doodle-cope" element={
          <PageTransition>
            <Suspense fallback={<div>Loading...</div>}><DoodleCope /></Suspense>
          </PageTransition>
        } />
        <Route path="/emergency-chill" element={
          <PageTransition>
            <Suspense fallback={<div>Loading...</div>}><EmergencyChill /></Suspense>
          </PageTransition>
        } />
        <Route path="/join-us" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <Suspense fallback={<div>Loading...</div>}><JoinUs /></Suspense>
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/login" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <Login />
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route path="/register" element={
          <PageTransition>
            <Navbar />
            <main className="min-h-screen pt-20">
              <Register />
            </main>
            <Footer />
          </PageTransition>
        } />
        <Route
          path="/user-dashboard"
          element={
            <PageTransition>
              <UserDashboard />
            </PageTransition>
          }
        />
        <Route path="/schedule" element={<PageTransition><Schedule /></PageTransition>} />
        <Route path="/admin-dashboard" element={<AdminPrivateRoute><PageTransition><AdminDashboard /></PageTransition></AdminPrivateRoute>} />
        <Route path="/admin-login" element={<PageTransition><AdminLogin /></PageTransition>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <ToastContainer position="top-right" autoClose={5000} />
        <AppRoutes />
      </div>
    </ThemeProvider>
  );
}

export default App;
