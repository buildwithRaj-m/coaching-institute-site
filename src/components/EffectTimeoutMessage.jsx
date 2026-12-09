import { useState, useEffect } from "react";

function WelcomeMessage() {

  const [message, setMessage] = useState("Please wait...");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setMessage("Welcome to Bright Future Coaching!")
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
    }
  }, []);

  return(
    <section>
      <h2>{message}</h2>
    </section>
  )
}

export default WelcomeMessage;