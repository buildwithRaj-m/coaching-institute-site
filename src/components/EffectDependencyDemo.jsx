import { useState, useEffect } from "react";

function EffectDependencyDemo() {
  const [roomId, setRoomId] = useState("general");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const options = {
      roomId: roomId
    }

    console.log("CONNECT:", options.roomId);

    return () => {
      console.log("DISCONNECT:", options.roomId);
      
    }
    
  }, [roomId])

  // function handleUpdate() {
  //   setRoomId(prevRoomId => {
  //     if(prevRoomId === "general") {
  //       return "support";
  //     }else if(prevRoomId === "support") {
  //       return "general";
  //     } else {
  //       return prevRoomId;
  //     }
  //   })
  // }

  // function handleUpdateTheme() {
  //   setTheme(prevTheme => {
  //     if(prevTheme === "light") {
  //       return "dark";
  //     }else if(prevTheme === "dark") {
  //       return "light";
  //     }else {
  //       return prevTheme;
  //     }
  //   })
  // }

  function handleUpdate() {
    setRoomId(prevRoomId =>
      prevRoomId === "general" ? "support" : "general"
    )
  }

  function handleUpdateTheme() {
    setTheme(prevTheme => 
      prevTheme === "light" ? "dark" : "light"
    )
  }

  return(
    <section>
      <h2>Current RoomId: {roomId}</h2>
      <button type="button" onClick={handleUpdate} >Switch Room</button>

      <h2>Current Theme: {theme}</h2>
      <button type="button" onClick={handleUpdateTheme} >Toggle Theme</button>
    </section>
  )
}

export default EffectDependencyDemo;