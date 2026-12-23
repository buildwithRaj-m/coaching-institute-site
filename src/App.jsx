import { useEffect, useState } from 'react';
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

  useEffect(() => {
    //Update the document language
    document.documentElement.lang = language;

    // Update browser tab title
    document.title = content.site.title;

    // Update search engine description
    const descriptionMeta = document.querySelector(
      'meta[name="description"]'
    );

    if (descriptionMeta) {
      descriptionMeta.setAttribute(
        "content",
        content.site.description
      );
    }
  }, [
    language,
    content.site.title,
    content.site.description
  ]);

  return (
    <>

    <a
    className='skip-link'
    href='#main-content'
    >
      {content.navbar.skipToContent}
    </a>

    <Navbar 
    language={language}
    onLanguageChange={setLanguage}
    content={content.navbar}
    />

    <main
    id='main-content'
    tabIndex={-1}
    >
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