import React from 'react';
import AmbientGlow from '../components/AmbientGlow';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-50 dark:bg-[#07090e] text-slate-900 dark:text-slate-100 selection:bg-indigo-500/35 selection:text-white transition-colors duration-300">
      {/* Interactive Ambient Light & Cursor Glow */}
      <AmbientGlow />

      {/* Floating Modern Glass Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About, Academic Snapshot & Ongoing VLSI Project */}
      <About />

      {/* Technical Skills & Engineering Workflow */}
      <Skills />

      {/* Latest Projects: ALU, Self-Balancing Robot, Rover & Deep Learning */}
      <Projects />

      {/* Leadership & Campus Experience */}
      <Experience />

      {/* Academic Trajectory & Coursework */}
      <Education />

      {/* Certifications & Achievements */}
      <Achievements />

      {/* Contact & Collaboration Hub */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
