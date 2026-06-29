import {
  FaEye,
  FaPen,
  FaTrash
} from "react-icons/fa";

const StudentTable = ({
  students,
  onView,
  onEdit,
  onDelete
}) => {
  return (

<div className="overflow-hidden rounded-3xl border bg-white shadow-xl">

<div className="border-b bg-gradient-to-r from-slate-900 to-slate-700 p-5">

<h2 className="text-xl font-bold text-white">

Student Registry

</h2>

<p className="text-sm text-slate-300">

Official Academic Records

</p>

</div>

<div className="overflow-x-auto">

<table className="min-w-full">

<thead className="bg-slate-100">

<tr>

<th className="px-6 py-4 text-left">
Student
</th>

<th className="px-6 py-4 text-left">
ID
</th>

<th className="px-6 py-4 text-left">
Department
</th>

<th className="px-6 py-4 text-left">
Year
</th>

<th className="px-6 py-4 text-left">
Status
</th>

<th className="px-6 py-4 text-center">
Actions
</th>

</tr>

</thead>

<tbody>

{students.map((student)=>(
<tr
key={student.id}
className="transition hover:bg-indigo-50"
>

<td className="px-6 py-5">

<div className="flex items-center gap-4">

<img
src={student.image}
className="h-14 w-14 rounded-xl object-cover"
/>

<div>

<h3 className="font-semibold">

{student.name}

</h3>

<p className="text-sm text-gray-500">

{student.email}

</p>

</div>

</div>

</td>

<td className="font-semibold px-6">

#{student.studentId}

</td>

<td className="px-6">

{student.department}

</td>

<td className="px-6">

{student.year}

</td>

<td className="px-6">

<span
className={`rounded-full px-3 py-2 text-xs font-semibold ${
student.status==="Active"
?"bg-green-100 text-green-700"
:"bg-red-100 text-red-700"
}`}
>

{student.status}

</span>

</td>

<td className="px-6">

<div className="flex justify-center gap-3">

<button
onClick={()=>onView(student)}
className="rounded-lg bg-blue-100 p-3 text-blue-600 transition hover:bg-blue-600 hover:text-white"
>

<FaEye/>

</button>

<button
onClick={()=>onEdit(student)}
className="rounded-lg bg-orange-100 p-3 text-orange-600 transition hover:bg-orange-600 hover:text-white"
>

<FaPen/>

</button>

<button
onClick={()=>onDelete(student)}
className="rounded-lg bg-red-100 p-3 text-red-600 transition hover:bg-red-600 hover:text-white"
>

<FaTrash/>

</button>

</div>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

  );
};

export default StudentTable;