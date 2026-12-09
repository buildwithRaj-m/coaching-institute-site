import './App.css'
import InstituteIntro from './components/InstituteIntro';
import CourseSection from './components/CourseSection';
import ContactSection from './components/ContactSection';
import ContentBox from './components/ContentBox';
import EnrollmentButton from './components/EnrollmentButton';
import CourseCard from './components/CourseCard';
import CourseSearch from './components/CourseSearch';
import InquiryForm from './components/InquiryForm';
import EventPropagationDemo from './components/EventPropagationDemo';
import StateCounter from './components/CounterComponent';
import StudentProfile from './components/StudentProfile';
import CourseListManager from './components/CourseListManager';
import CourseObjectManager from './components/CourseObjectManager';
import EffectIntervalTimer from './components/EffectIntervalTimer';
import WelcomeMessage from './components/EffectTimeoutMessage';
import EffectKeyboardListener from './components/EffectKeyboardListener';
import EffectDependencyDemo from './components/EffectDependencyDemo';

function App() {
  const instituteName = "Bright Future Coaching";

  const courses = ["Mathematics", "Science", "English"];

  const courseCount = courses.length;

  const courseDetails = {
    level: "Beginner",
    duration: "6 months",
    mode: "Online"
  };

  function handleEnrollment() {
    console.log("Enrollment button clicked!")
  }

  return (
    <main className='practice-page'>
      <h1>{instituteName}</h1>

      <WelcomeMessage />

      <EffectKeyboardListener />

      <ContentBox>
        <p>Learn today. Lead tomorrow.</p>
        <p>Quality education for a brighter future.</p>
      </ContentBox>

      <InstituteIntro />

      <CourseSearch />

      <InquiryForm />

      <EventPropagationDemo />

      <StateCounter />

      <StudentProfile />

      <CourseListManager />

      <CourseObjectManager />

      <EffectIntervalTimer />

      <EffectDependencyDemo />

      <CourseSection
      courseCount={courseCount} 
      courses={courses}
      courseDetails={courseDetails}
      />

      <CourseCard 
      courseName="React Development"
      duration="3 Months"
      />

      <EnrollmentButton onEnroll={handleEnrollment} />

      <ContactSection />

    </main>
  )
}
export default App;
