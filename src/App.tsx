import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Achievements from './components/Achievements';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Achievements />
      <HowItWorks />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;