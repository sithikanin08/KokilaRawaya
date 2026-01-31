import React from 'react';
// Components will be imported here
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import RoleList from './components/RoleList';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-brand-black overflow-x-hidden font-sans">
      <Hero />
      <About />
      <Timeline />
      <RoleList />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
