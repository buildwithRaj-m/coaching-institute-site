import './App.css'
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import CoursesSection from './components/CoursesSection';

function App() {
  return (
    <>
    <Navbar />

    <main>
      <HeroSection />
      <CoursesSection />
    </main>
    </>
  );
}
export default App;
