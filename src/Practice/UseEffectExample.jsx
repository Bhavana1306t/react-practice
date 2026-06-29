// import { useState, useEffect } from "react";

// function UseEffectExample() {
//   const [count, setCount] = useState(0);

  // useEffect(() => {
  //   console.log("Component rendered");
  // });

  //empty dependency array
//   useEffect(() => {
//   console.log("Component mounted");
// }, []);

//   return (
//     <div>
//       <h2>useEffect Example</h2>

//       <h3>Count: {count}</h3>

//       <button onClick={() => setCount(count + 1)}>
//         Increase
//       </button>


//       <button onClick= {() => setCount(count-1)}>Decrease</button>

//       <button onClick= {()=> setCount(0)}>Reset</button>

//     </div>
//   );
// }

// export default UseEffectExample;

//Cleanup Function
import { useState, useEffect } from "react";

function UseEffectExample() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());                 //Stores the current date and time in state
    }, 1000);

    return () => {
      clearInterval(interval);
      console.log("Interval cleared");
    };
  }, []);

  return (
    <div>
      <h2>Digital Clock</h2>
      <h1>{time.toLocaleTimeString()}</h1>
      <p>{time.toLocaleDateString()}</p>
    </div>
  );
}

export default UseEffectExample;