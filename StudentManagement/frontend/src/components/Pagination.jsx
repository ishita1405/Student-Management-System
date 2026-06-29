import {
FaChevronLeft,
FaChevronRight
} from "react-icons/fa";

const Pagination = ({
currentPage,
totalPages,
onPageChange
})=>{

const pages=[];

for(let i=1;i<=totalPages;i++){

pages.push(i)

}

return(

<div className="flex justify-center mt-10">

<div className="flex items-center gap-2 bg-white rounded-2xl shadow-lg border p-3">

<button

disabled={currentPage===1}

onClick={()=>onPageChange(currentPage-1)}

className="h-11 w-11 rounded-xl border hover:bg-indigo-600 hover:text-white disabled:opacity-40"

>

<FaChevronLeft/>

</button>

{

pages.map(page=>(

<button

key={page}

onClick={()=>onPageChange(page)}

className={`

h-11

w-11

rounded-xl

font-semibold

transition

${currentPage===page

?

"bg-gradient-to-r from-indigo-600 to-blue-600 text-white"

:

"hover:bg-slate-100"

}

`}

>

{page}

</button>

))

}

<button

disabled={currentPage===totalPages}

onClick={()=>onPageChange(currentPage+1)}

className="h-11 w-11 rounded-xl border hover:bg-indigo-600 hover:text-white disabled:opacity-40"

>

<FaChevronRight/>

</button>

</div>

</div>

)

}

export default Pagination