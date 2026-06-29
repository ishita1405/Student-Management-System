const Filter = ({
    department,
    year,
    status,
    departments,
    years,
    onDepartmentChange,
    onYearChange,
    onStatusChange
})=>{

return(

<div className="grid lg:grid-cols-3 gap-5">

<div className="relative">

<label className="absolute -top-3 left-4 bg-white px-2 text-xs text-indigo-600 font-semibold">

Department

</label>

<select

value={department}

onChange={onDepartmentChange}

className="w-full rounded-2xl border bg-white p-4 shadow"

>

<option value="">All Departments</option>

{departments.map(dep=>(

<option key={dep}>

{dep}

</option>

))}

</select>

</div>

<div className="relative">

<label className="absolute -top-3 left-4 bg-white px-2 text-xs text-indigo-600 font-semibold">

Year

</label>

<select

value={year}

onChange={onYearChange}

className="w-full rounded-2xl border bg-white p-4 shadow"

>

<option value="">All Years</option>

{years.map(year=>(

<option key={year}>

{year}

</option>

))}

</select>

</div>

<div className="relative">

<label className="absolute -top-3 left-4 bg-white px-2 text-xs text-indigo-600 font-semibold">

Status

</label>

<select

value={status}

onChange={onStatusChange}

className="w-full rounded-2xl border bg-white p-4 shadow"

>

<option value="">

All Status

</option>

<option>

Active

</option>

<option>

Inactive

</option>

</select>

</div>

</div>

)

}

export default Filter