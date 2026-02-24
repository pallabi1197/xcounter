import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleCount = (value) => {
    setCount((prev) => prev + value);
  };

  return (
    <>
      <h1>Counter App</h1>
      <p>Count: {count} </p>
      <button onClick={() => handleCount(1)}>Increment</button>
      <button onClick={() => handleCount(-1)}>Decrement</button>
    </>
  );
}

export default App;
