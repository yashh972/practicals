import React, { useState } from "react";

function App() {
  // State example
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>State and Props Example</h1>

      {/* ---- STATE EXAMPLE ---- */}
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      {/* ---- PROPS EXAMPLE ---- */}
      <Greeting name="Yash" />
      <Greeting name="Riya" />
      <Greeting name="Amit" />
    </div>
  );
}

// Child component using PROPS
function Greeting(props) {
  return <h3>Hello, {props.name}! 👋</h3>;
}

export default App;

