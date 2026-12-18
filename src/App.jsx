import './App.css'
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import CoursesSection from './components/CoursesSection';
import AboutSection from './components/AboutSection';

function App() {
  return (
    <>
    <Navbar />

    <main>
      <HeroSection />
      <CoursesSection />
      <AboutSection />
    </main>
    </>
  );
}

export default App;