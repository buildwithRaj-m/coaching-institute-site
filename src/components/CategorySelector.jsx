function CategorySelector({
  categories,
  selectedCategory,
  onCategoryChange,
  categoryLabels,
  filterLabel
}) {
  return (
    <div
    className="course-category-selector"
    role="group"
    aria-label={filterLabel}
    >

      {categories.map((category) => (
        <button
        key={category}
        type="button"
        aria-pressed={selectedCategory === category }
        onClick={() => onCategoryChange(category)}
        >
          {categoryLabels[category]}
        </button>
      ))}

    </div>
  );
}

export default CategorySelector;