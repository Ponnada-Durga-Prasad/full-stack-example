import React, { useEffect } from "react";
import { io } from "socket.io-client";

function App() {
  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    socket.on("welcome-message", (data) => {
      console.log("Received:", data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return <h1>LiveWire Client Running...</h1>;
}

export default App;
