
import React, { useEffect, useRef } from 'react';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Certificates from './components/Certificates';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
 const cursorGlowRef = useRef(null);

useEffect(() => {
  const handlePointerMove = (e) => {
    if (cursorGlowRef.current) {
      cursorGlowRef.current.style.transform =
        `translate3d(${e.clientX - 15}px, ${e.clientY - 15}px, 0)`;
    }
  };

  window.addEventListener('pointermove', handlePointerMove, { passive: true });

  return () => {
    window.removeEventListener('pointermove', handlePointerMove);
  };
}, []);

  return (
    <>
{/* ELECTRIC BLUE CURSOR GLOW */}
<div
  ref={cursorGlowRef}
  className="pointer-events-none fixed z-[9998] hidden md:block"
  style={{
    width: '30px',
    height: '30px',
    left: 0,
    top: 0,
    borderRadius: '50%',
    background:
      'radial-gradient(circle, rgba(56, 189, 248, 0.65) 0%, rgba(14, 165, 233, 0.35) 40%, rgba(14, 165, 233, 0.12) 65%, transparent 80%)',
    filter: 'blur(3px)',
    boxShadow:
      '0 0 12px rgba(56, 189, 248, 0.65), 0 0 24px rgba(14, 165, 233, 0.3)',
    willChange: 'transform',
    transition: 'none',
    backfaceVisibility: 'hidden',
  }}
/>

      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Certificates />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
