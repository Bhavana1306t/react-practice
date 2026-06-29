import { useRef } from "react";

function UseRefCounter() {
  const countRef = useRef(0);

  const handleClick = () => {
    countRef.current++;
    console.log("Count:", countRef.current);
  };

  return (
    <div>
      <h2>useRef Counter</h2>

      <p>
        Open the Console and click the button.
      </p>

      <button onClick={handleClick}>
        Increase
      </button>
    </div>
  );
}

export default UseRefCounter;