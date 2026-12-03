import './App.css'

function App() {
  const instituteName = "Bright Future Coaching";

  const courseCount = 3;

  return (
    <main className='practice-page'>
      <h1>{instituteName}</h1>
      <p>Learn today.Lead tomorrow</p>

      <section>
      <h2>Our Institute</h2>
      <p>Quality education and guidance to help students achieve their goals.</p>
      </section>


      <section>
      <h2>Our Courses</h2>
      <ul>
      <li>Mathematics</li>
      <li>Science</li>
      <li>English</li>
      </ul>
      
      <p>Courses available:{courseCount}.</p>
      </section>
    
    </main>
  )
}
export default App;
