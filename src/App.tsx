import { useState, useCallback } from 'react';
import './App.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingActionButton } from '@/components/FloatingActionButton';
import { LoadingScreen } from '@/components/LoadingScreen';
import { HeroSection } from '@/sections/HeroSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { AboutSection } from '@/sections/AboutSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { TechnologySection } from '@/sections/TechnologySection';
import { ContactSection } from '@/sections/ContactSection';

function App() {
  const [, setLoaded] = useState(false);

  const handleReady = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <LoadingScreen onReady={handleReady} />

      <Header />

      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TestimonialsSection />
        <TechnologySection />
        <ContactSection />
      </main>

      <Footer />

      <FloatingActionButton />
    </>
  );
}

export default App;
