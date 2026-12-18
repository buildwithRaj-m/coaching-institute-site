import { useState } from "react";
import courses from "../data/courses.js"
import CategorySelector from "./CategorySelector";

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
    <section id="courses" aria-labelledby="courses-heading">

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
          <article key={course.id}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
          </article>
        ))}

      </div>

    </section>
  )
}

export default CoursesSection;