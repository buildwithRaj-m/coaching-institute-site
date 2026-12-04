import './App.css'
import InstituteIntro from './components/InstituteIntro';
import CourseSection from './components/CourseSection';

function App() {
  const instituteName = "Bright Future Coaching";
  
  return (
    <main className='practice-page'>
      <h1>{instituteName}</h1>
      <p>Learn today. Lead tomorrow.</p>
      <InstituteIntro />
      <CourseSection />
    </main>
  )
}
export default App;
