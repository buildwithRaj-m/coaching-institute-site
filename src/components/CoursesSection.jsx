import { useState } from "react";
import courses from "../data/courses.js"
import CategorySelector from "./CategorySelector";
import CourseCard from './CourseCard.jsx'

function CoursesSection({ content }) {
  const categories = Object.keys(content.categories);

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
        {content.heading}
      </h2>

      <p>
        {content.intro}
      </p>

      <CategorySelector
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
      categoryLabels={content.categories}
      filterLabel={content.filterLabel}
      />

      <div className="course-list">

        {filteredCourses.map((course) => (
          <CourseCard
          key={course.id}
          course={course}
          translatedCourse={content.items[course.id]}
          labels={content.cardLabels}
          categoryLabels={content.categories}
          />
        ))}

      </div>

      </div>

    </section>
  )
}

export default CoursesSection;