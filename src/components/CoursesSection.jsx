import { useState } from "react";
import courses from "../data/courses.js"
import CategorySelector from "./CategorySelector";
import CourseCard from './CourseCard.jsx'

function CoursesSection() {
  const categories = [
    "All Courses",
    "JEE",
    "NEET",
    "UPSC",
    "SSC/Banking"
  ];

  const [selectedCategory, setSelectedCategory] = useState("All Courses");

  const filteredCourses = selectedCategory === "All Courses"
  ? courses
  : courses.filter((course) => course.category === selectedCategory);

  return (
    <section 
    id="courses" 
    className="page-section"
    aria-labelledby="courses-heading"
    >

      <div className="container">

      <h2 id="courses-heading">
        Explore Our Courses
      </h2>

      <p>
        Find the right preparation program for your goals.
      </p>

      <CategorySelector
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
      />

      <div className="course-list">

        {filteredCourses.map((course) => (
          <CourseCard
          key={course.id}
          course={course}
          />
        ))}

      </div>

      </div>

    </section>
  )
}

export default CoursesSection;