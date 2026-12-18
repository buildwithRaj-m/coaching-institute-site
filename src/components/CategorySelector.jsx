function CategorySelector({
  categories,
  selectedCategory,
  onCategoryChange
}) {
  return (
    <div
    className="course-category-selector"
    role="group"
    aria-label="Filter courses by category"
    >

      {categories.map((category) => (
        <button
        key={category}
        type="button"
        aria-pressed={selectedCategory === category }
        onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}

    </div>
  );
}

export default CategorySelector;