// function App() {
//   return (
//     <div>
//       <h1>My First React App</h1>  //jsx ele
//       <h2>Name: Bhavana</h2>
//       <p>Learning React Step by Step</p>
//     </div>
//   );
// }

// const { use } = require("react");

// export default App;

//javascript inside jsx
// function App() {
//   const name = "Bhavana";
//   const course = "B.Tech";
//   const skill = "React";

//   return (
//     <div>
//       <h1>Hello {name}</h1>
//       <p>Course: {course}</p>
//       <p>Learning: {skill}</p>
//     </div>
//   );
// }

// export default App;

//components in react
// function Header() {
//   return <h1>My Portfolio</h1>;
// }

// function Footer() {
//   return <p>Thank You for Visiting</p>;
// }

// function App() {
//   return (
//     <div>
//       <Header />
//       <h2>Name: Bhavana</h2>
//       <p>Learning React</p>
//       <Footer />
//     </div>
//   );
// }

// export default App;

//props in react
// function Student(props) {
//   return (
//     <div>
//       <h2>Name: {props.name}</h2>
//       <p>Course: {props.course}</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <Student name="Bhavana" course="B.Tech" />
//       <Student name="Ravi" course="B.Sc" />
//     </div>
//   );
// }

// export default App;

//Shorter Way (Destructuring)
// function Student({ name, age }) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <p>Age: {age}</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <Student
//       name="Bhavana"
//       age="21"
//     />
//   );
// }

// export default App;


// function Student({ name, course, year }) {
//   return (
//     <div>
//       <h2>Name: {name}</h2>
//       <p>Course: {course}</p>
//       <p>Year: {year}</p>
//       <hr />
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <h1>Student List</h1>

//       <Student
//         name="Bhavana"
//         course="B.Tech"
//         year="4th"
//       />

//       <Student
//         name="Ravi"
//         course="B.Sc"
//         year="3rd"
//       />

//       <Student 
//       name = 'Priya'
//       course = 'B.com'
//       year = '2nd'
//       />
//     </div>
//   );
// }

// export default App;

//useState
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h1>Count: {count}</h1>

//       <button onClick={() => setCount(count + 1)}> 
//         Increase
//       </button> //arrow fun
//       <button onClick= {() => setCount(count-1)}>Decrease</button>
//       <button onClick={()=> setCount(0)}>Reset</button>
//     </div>
//   );
// }

// export default App;


//useEffect
// import UseEffectExample from "./Practice/UseEffectExample";

// function App() {
//   return (
//     <>
//       <UseEffectExample />
//     </>
//   );
// }

// export default App;

//useRef
// import UseRefExample from "./Practice/UseRefExample";
// function App() {
//   return <UseRefExample />;
// }

// export default App;


//useRef Counter
// import UseRefCounter from "./Practice/UseRefCounter";
// function App() {
//   return <UseRefCounter />;
// }

// export default App;



//stopwatch
import Stopwatch from "./Practice/Stopwatch";
function App() {
  return <Stopwatch />;
}

export default App;