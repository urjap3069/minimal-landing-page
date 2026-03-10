import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/globals.scss';

function App() {
  return (
    <div className="App">
      <Hero />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
