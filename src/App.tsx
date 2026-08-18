import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Publications } from './components/Publications';
import { Patents } from './components/Patents';
import { Experience } from './components/Experience';
import { Teaching } from './components/Teaching';
import { AwardsCertifications } from './components/AwardsCertifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-brand-500 selection:text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Publications />
        <Patents />
        <Experience />
        <Teaching />
        <AwardsCertifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
