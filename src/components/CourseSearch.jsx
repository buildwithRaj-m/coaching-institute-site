function CourseSearch() {
  function handleSearch(event) {
    console.log(event.target.value);
  }

  function handleKeyDown(event) {
    if(event.key === "Enter") {
      console.log("Search submitted!");
    }
  }

  return (
    <div>
      <input 
        type="text"
        onChange={handleSearch}
        onKeyDown={handleKeyDown}
        placeholder="Search courses..."
      />
    </div>
  )
}

export default CourseSearch;