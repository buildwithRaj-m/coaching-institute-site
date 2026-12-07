function EventPropagationDemo() {
  function handleClickCapture() {
    console.log("Parent capture");
  }

  function handleClick() {
    console.log("Parent bubble");
  }

  function handleStopPropagation(event) {
    event.stopPropagation();
    console.log("Propagation stopped")
  }

  return (
    <section
    onClick={handleClick}
    onClickCapture={handleClickCapture}
    >
      <h2>Event Propagation Practice</h2>

      <button 
      type="button" 
      onClick={() => console.log("Normal button clicked")}
      >
        Normal Click
      </button>

      <button type="button" onClick={handleStopPropagation}>Stop Propagation</button>
    </section>
  )
}

export default EventPropagationDemo;