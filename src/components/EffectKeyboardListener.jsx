import { useState, useEffect } from "react";

function EffectKeyboardListener() {
  const [lastKey, setLastKey] = useState("No key pressed");

  useEffect(() => {
    function handleKeyDown(event) {
      setLastKey(event.key);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    }
  }, [])

  return (
    <h2>Last pressed key: {lastKey}</h2>
  )
}

export default EffectKeyboardListener;
