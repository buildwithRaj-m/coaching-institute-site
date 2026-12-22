import { useState } from 'react';
import translations from './data/translations.js';
import './App.css'
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import CoursesSection from './components/CoursesSection';
import AboutSection from './components/AboutSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import InstituteContactSection from './components/InstituteContactSection';
import Footer from './components/Footer';

function App() {

  const [language, setLanguage] = useState("en");

  const content = translations[language];

  return (
    <>
    <Navbar 
    language={language}
    onLanguageChange={setLanguage}
    content={content.navbar}
    />

    <main>
      <HeroSection content={content.hero} />
      <CoursesSection content={content.courses}/>
      <TestimonialsSection content={content.testimonials}/>
      <AboutSection content={content.about}/>
      <WhyChooseUsSection content={content.whyChooseUs}/>
      <InstituteContactSection content={content.contact}/>
    </main>

    <Footer content={content.footer}/>
    </>
  );
}

export default App;