import React, { useState } from "react";

function App() {
  // 1️⃣ Theme State
  const [isDark, setIsDark] = useState(false);

  // 2️⃣ Toggle Function
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    // 3️⃣ Dynamic class based on state
    <div className={isDark ? "app dark" : "app light"}>
      <h1>{isDark ? "Dark Mode 🌙" : "Light Mode ☀️"}</h1>

      <p>
        This is a simple React theme switch example using useState.
      </p>

      <button onClick={toggleTheme}>
        Switch to {isDark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default App;
