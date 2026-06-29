import {
  FaEnvelope,
  FaPhoneAlt,
  FaUserGraduate,
  FaPen,
  FaTrash,
  FaEye,
  FaCircle
} from "react-icons/fa";

const StudentCard = ({
  student,
  onView,
  onEdit,
  onDelete
}) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Decorative Gradient */}
      <div className="h-2 bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400"></div>

      {/* Registry Stamp */}
      <div className="absolute right-4 top-5 rotate-12 rounded-full border-2 border-red-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-red-500">
        Official Record
      </div>

      <div className="p-6">

        {/* Student Profile */}
        <div className="flex items-center gap-5">

          <img
            src={student.image}
            alt={student.name}
            className="h-24 w-24 rounded-2xl border-4 border-indigo-100 object-cover shadow-md"
          />

          <div className="flex-1">

            <h2 className="text-2xl font-bold text-slate-800">
              {student.name}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Student ID
            </p>

            <p className="font-semibold text-indigo-600">
              #{student.studentId}
            </p>

          </div>

          <div>

            <span
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                student.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-600"
              }`}
            >
              <FaCircle
                className="mr-2 inline text-[8px]"
              />
              {student.status}
            </span>

          </div>

        </div>

        {/* Divider */}
        <div className="my-6 border-t border-dashed"></div>

        {/* Details */}
        <div className="grid gap-4 md:grid-cols-2">

          <div>

            <p className="text-xs uppercase tracking-widest text-gray-400">
              Department
            </p>

            <div className="mt-2 flex items-center gap-2 text-slate-700">

              <FaUserGraduate className="text-indigo-600"/>

              {student.department}

            </div>

          </div>

          <div>

            <p className="text-xs uppercase tracking-widest text-gray-400">
              Year
            </p>

            <h3 className="mt-2 font-semibold">
              {student.year}
            </h3>

          </div>

          <div>

            <p className="text-xs uppercase tracking-widest text-gray-400">
              Email
            </p>

            <div className="mt-2 flex items-center gap-2">

              <FaEnvelope className="text-blue-600"/>

              <span className="truncate">
                {student.email}
              </span>

            </div>

          </div>

          <div>

            <p className="text-xs uppercase tracking-widest text-gray-400">
              Phone
            </p>

            <div className="mt-2 flex items-center gap-2">

              <FaPhoneAlt className="text-green-600"/>

              {student.phone}

            </div>

          </div>

        </div>

      </div>

      {/* Actions */}
      <div className="flex border-t">

        <button
          onClick={() => onView(student)}
          className="flex flex-1 items-center justify-center gap-2 py-4 font-semibold text-indigo-600 transition hover:bg-indigo-50"
        >
          <FaEye />
          View
        </button>

        <button
          onClick={() => onEdit(student)}
          className="flex flex-1 items-center justify-center gap-2 border-l py-4 font-semibold text-orange-500 transition hover:bg-orange-50"
        >
          <FaPen />
          Edit
        </button>

        <button
          onClick={() => onDelete(student)}
          className="flex flex-1 items-center justify-center gap-2 border-l py-4 font-semibold text-red-500 transition hover:bg-red-50"
        >
          <FaTrash />
          Delete
        </button>

      </div>

    </div>
  );
};

export default StudentCard;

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