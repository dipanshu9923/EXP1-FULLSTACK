// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Simple Counter SPA</h2>
//       <h1>{count}</h1>

//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
//         Decrement
//       </button>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const addTask = () => {
//     if (task !== "") {
//       setTasks([...tasks, task]);
//       setTask("");
//     }
//   };

//   const deleteTask = (index) => {
//     setTasks(tasks.filter((_, i) => i !== index));
//   };

//   return (
//     <div style={{ margin: "50px" }}>
//       <h2>To-Do List SPA</h2>

//       <input
//         type="text"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />
//       <button onClick={addTask}>Add</button>

//       <ul>
//         {tasks.map((t, index) => (
//           <li key={index}>
//             {t}
//             <button onClick={() => deleteTask(index)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [dark, setDark] = useState(false);

//   return (
//     <div
//       style={{
//         height: "100vh",
//         backgroundColor: dark ? "black" : "white",
//         color: dark ? "white" : "black",
//         textAlign: "center",
//         paddingTop: "50px",
//       }}
//     >
//       <h2>Theme Toggle SPA</h2>
//       <button onClick={() => setDark(!dark)}>
//         Switch to {dark ? "Light" : "Dark"} Mode
//       </button>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//   };

//   return (
//     <div style={{ margin: "50px" }}>
//       <h2>Simple Form SPA</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <br /><br />

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <br /><br />

//         <button type="submit">Submit</button>
//       </form>

//       {submitted && (
//         <div>
//           <h3>Submitted Data</h3>
//           <p>Name: {name}</p>
//           <p>Email: {email}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;
