import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Landing from './pages/Landing';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [userData, setUserData] = useState({
    name: 'Marry Doe',
    email: 'Marry@Gmail.Com',
  });

  const handleLogin = (email) => {
    setUserData(prevData => ({ ...prevData, email: email }));
  };

  const handleSignup = (name, email) => {
    setUserData({ name: name, email: email });
  };

  const PageRenderer = () => {
    const navigate = useNavigate();

    return (
      <AnimatePresence exitBeforeEnter>
        <Routes>
          <Route path="/" element={<Landing onLogin={() => navigate('/login')} onCreateAccount={() => navigate('/signup')} />} />
          <Route path="/login" element={<Login onLogin={(email) => { handleLogin(email); navigate('/profile'); }} />} />
          <Route path="/signup" element={<Signup onSignup={(name, email) => { handleSignup(name, email); navigate('/profile'); }} />} />
          <Route path="/profile" element={<Profile userData={userData} onBack={() => navigate('/')} />} />
        </Routes>
      </AnimatePresence>
    );
  };

  return (
    <Router>
      <PageRenderer />
    </Router>
  );
}

export default App;