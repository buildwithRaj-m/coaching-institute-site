import { useState } from "react";

function StateCounter() {

  const [count, setCount] =  useState(0);

  function handleAddition() {
    setCount(prevCount => prevCount + 1);
  }

  function handleSubtract() {
    setCount(prevCount => prevCount - 1);
  }

  function handleIncreaseThree() {
    setCount(prevCount => prevCount + 1)
    setCount(prevCount => prevCount + 1)
    setCount(prevCount => prevCount + 1)
  }

  function handleReset() {
    setCount(0);
  }

  return (
    <section>
      <h2>Counter: {count}</h2>

      <button 
      type="button" 
      onClick={handleAddition}
      >
        Increase +1
      </button>

      <button
      type="button"
      onClick={handleSubtract}
      >
        Decrease -1
      </button>

      <button
      type="button"
      onClick={handleIncreaseThree}
      >
        Increase +3
      </button>

      <button 
      type="button"
      onClick={handleReset}
      >
        Reset
      </button>
    </section>
  )
}

export default StateCounter;