function CourseSearch() {
  function handleSearch(event) {
    console.log(event.target.value);
  }

  return (
    <div>
      <input 
        type="text"
        onChange={handleSearch}
        placeholder="Search courses..."
      />
    </div>
  )
}

export default CourseSearch;