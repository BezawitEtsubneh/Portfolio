import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './components/Homepage/HomePage';
import About from './components/About/About';
import Sidebar from './components/Sidebar';
import Layout from './Layout/Layout';

function App() {
  const location = useLocation();

  return (
    <Layout>
      <Sidebar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

export default function AppWrapper() {
  return (
    <Router basename="/">
      <App />
    </Router>
  );
}