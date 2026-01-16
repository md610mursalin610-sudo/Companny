import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Work } from './components/Work';
import { Process } from './components/Process';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ChatAgent } from './components/ChatAgent';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';

function App() {
  return (
    <div className="bg-background min-h-screen text-white font-sans selection:bg-indigo-500/30">
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <Work />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <ChatAgent />
    </div>
  );
}

export default App;