// useRef is a React Hook that lets you:
//In React, we avoid searching the whole document. Instead, we use a ref:
// Access a DOM element directly (like an <input> or <button>).
// Store a value that doesn't trigger a re-render when it changes.


import { useRef, useEffect } from "react";

function UseRefExample() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();     //You're calling the browser's built-in focus() method on that input element.
  }, []);

  return (
    <div>
      <h2>useRef Example</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your name"
      />

      <button onClick={() => inputRef.current.value = ""}>
        Clear Input
     </button>
    </div>
  );
}

export default UseRefExample;