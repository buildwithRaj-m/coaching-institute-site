import './App.css'
import InstituteIntro from './components/InstituteIntro';
import CourseSection from './components/CourseSection';
import ContactSection from './components/ContactSection';

function App() {
  const instituteName = "Bright Future Coaching";

  const courseCount = 3;
  
  return (
    <main className='practice-page'>
      <h1>{instituteName}</h1>
      <p>Learn today. Lead tomorrow.</p>
      <InstituteIntro />
      <CourseSection courseCount={courseCount} />
      <ContactSection />
    </main>
  )
}
export default App;
