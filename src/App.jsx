import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Modalities from './components/Modalities';
import Conditions from './components/Conditions';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Resources from './components/Resources';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f5]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Modalities />
        <Conditions />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Resources />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
