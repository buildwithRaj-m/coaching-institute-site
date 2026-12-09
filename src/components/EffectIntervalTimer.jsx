import { useState, useEffect } from "react";

function EffectIntervalTimer() {

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("Interval running");
      
      setSeconds(prevSeconds => prevSeconds + 1);
    }, 1000)

    return () => {
      console.log("Internal closed");
      
      clearInterval(intervalId);
    }
  }, []);

  return(
    <section>
      <h2>Timer: {seconds}</h2>
    </section>
  )
}

export default EffectIntervalTimer;