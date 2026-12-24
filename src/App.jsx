import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Websites from './components/Websites';
import MoreWork from './components/MoreWork';
import Experience from './components/Experience';
import Contact from './components/Contact';

const App = () => (
  <>
    <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-cloud focus:p-3">Skip to my work</a>
    <Nav />
    <main>
      <Hero />
      <Work />
      <Websites />
      <MoreWork />
      <Experience />
    </main>
    <Contact />
  </>
);

export default App;
