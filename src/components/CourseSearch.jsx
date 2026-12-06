function CourseSearch() {
  function handleSearch(event) {
    console.log(event.target.value);
  }

  function handleKeyDown(event) {
    if(event.key === "Enter") {
      console.log("Search submitted!");
    }
  }

  function handleFocus() {
    console.log("Search input focused!");
  }

  function handleBlur() {
    console.log("Search input lost focus");
  }

  return (
    <div>
      <input 
        type="text"
        onChange={handleSearch}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder="Search courses..."
      />
    </div>
  )
}

export default CourseSearch;