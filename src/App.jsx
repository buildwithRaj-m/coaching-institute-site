import './App.css'
import InstituteIntro from './components/InstituteIntro';
import CourseSection from './components/CourseSection';
import ContactSection from './components/ContactSection';
import ContentBox from './components/ContentBox';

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
      <ContentBox>
        <p>Learn today. Lead tomorrow.</p>
        <p>Quality education for a brighter future.</p>
      </ContentBox>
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
