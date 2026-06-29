// import { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [students, setStudents] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   const getStudents = async () => {
//     try {
//       setLoading(true);

//       const response = await fetch("http://localhost:3000/student");
//       const data = await response.json();

//       setStudents(data);
//     } catch (error) {
//       console.log(error);
//       alert("Backend is not running!");
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     getStudents();
//   }, []);

//   const filteredStudents = students.filter((student) =>
//     student.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="container">

//       <h1>🎓 Student Management System</h1>

//       <div className="topBar">

//         <input
//           type="text"
//           placeholder="Search Student..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <button onClick={getStudents}>Refresh</button>

//       </div>

//       {loading ? (
//         <h2>Loading Students...</h2>
//       ) : (
//         <div className="cards">

//           {filteredStudents.map((student) => (

//             <div className="card" key={student.id}>

//               <div className="avatar">
//                 {student.name.charAt(0)}
//               </div>

//               <h2>{student.name}</h2>

//               <p>
//                 <strong>ID:</strong> {student.id}
//               </p>

//               <p>
//                 <strong>Email:</strong> {student.email}
//               </p>

//               <p>
//                 <strong>Course:</strong> {student.course}
//               </p>

//             </div>

//           ))}

//         </div>
//       )}

//     </div>
//   );
// }

// export default App;

// *{
//     margin:0;
//     padding:0;
//     box-sizing:border-box;
//     font-family:Arial, Helvetica, sans-serif;
// }

// body{
//     background:linear-gradient(135deg,#4facfe,#00f2fe);
// }

// .container{

//     width:90%;
//     margin:auto;
//     padding:30px;
// }

// h1{

//     text-align:center;
//     color:white;
//     margin-bottom:30px;
// }

// .topBar{

//     display:flex;
//     justify-content:center;
//     gap:20px;
//     margin-bottom:30px;
// }

// input{

//     width:350px;
//     padding:12px;
//     border:none;
//     border-radius:8px;
//     font-size:16px;
// }

// button{

//     padding:12px 25px;
//     border:none;
//     border-radius:8px;
//     background:#0d6efd;
//     color:white;
//     cursor:pointer;
//     font-size:16px;
// }

// button:hover{

//     background:#084298;
// }

// .cards{

//     display:grid;
//     grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
//     gap:25px;
// }

// .card{

//     background:white;
//     border-radius:15px;
//     padding:25px;
//     text-align:center;
//     box-shadow:0 8px 20px rgba(0,0,0,.2);
//     transition:.3s;
// }

// .card:hover{

//     transform:translateY(-8px);
// }

// .avatar{

//     width:80px;
//     height:80px;
//     background:#0d6efd;
//     color:white;
//     border-radius:50%;
//     display:flex;
//     justify-content:center;
//     align-items:center;
//     margin:auto;
//     font-size:35px;
//     font-weight:bold;
//     margin-bottom:20px;
// }

// .card h2{

//     color:#0d6efd;
//     margin-bottom:15px;
// }

// .card p{

//     margin:8px;
//     color:#444;
// }