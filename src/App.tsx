import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Vision from './components/Vision';
import ProgramAndNews from './components/ProgramAndNews';
import Contact from './components/Contact';
import AboutMe from './components/AboutMe';
import ThankYou from './components/ThankYou';
import Impressum from './components/Impressum';

function Home() {
  return (
    <>
      <Hero />
      <ThankYou />
      <Vision />
      <ProgramAndNews />
      <AboutMe />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/impressum" element={<Impressum />} />
        </Routes>
        <Analytics />
      </div>
    </Router>
  );
}