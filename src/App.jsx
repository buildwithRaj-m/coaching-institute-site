import './App.css'
import InstituteIntro from './components/InstituteIntro';
import CourseSection from './components/CourseSection';
import ContactSection from './components/ContactSection';

function App() {
  const instituteName = "Bright Future Coaching";

  const courses = ["Mathematics", "Science", "English"];

  const courseCount = courses.length;

  const courseDetails = {
    level: "Beginner",
    duration: "6 months",
    mode: "Online"
  };

  return (
    <main className='practice-page'>
      <h1>{instituteName}</h1>
      <p>Learn today. Lead tomorrow.</p>
      <InstituteIntro />
      <CourseSection
      courseCount={courseCount} 
      courses={courses}
      courseDetails={courseDetails}
      />
      <ContactSection />
    </main>
  )
}
export default App;
