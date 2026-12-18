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
  return (
    <>
    <Navbar />

    <main>
      <HeroSection />
      <CoursesSection />
      <TestimonialsSection />
      <AboutSection />
      <WhyChooseUsSection />
      <InstituteContactSection />
    </main>

    <Footer />
    </>
  );
}

export default App;