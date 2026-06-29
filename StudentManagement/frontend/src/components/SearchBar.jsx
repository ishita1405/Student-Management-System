import { FaSearch, FaTimes } from "react-icons/fa";

const SearchBar = ({
    value,
    onChange,
    onClear,
    placeholder = "Search students..."
}) => {

    return (

<div className="relative w-full">

<div
className="
flex
items-center
rounded-2xl
bg-white
border
border-slate-200
shadow-md
focus-within:ring-2
focus-within:ring-indigo-500
transition
">

<div className="px-5">

<FaSearch className="text-gray-400"/>

</div>

<input

value={value}

onChange={onChange}

placeholder={placeholder}

className="w-full py-4 outline-none bg-transparent"

/>

{value && (

<button

onClick={onClear}

className="px-5 text-gray-400 hover:text-red-500"

>

<FaTimes/>

</button>

)}

<div className="hidden lg:flex mr-4">

<span className="rounded-lg border px-2 py-1 text-xs bg-slate-100">

Ctrl K

</span>

</div>

</div>

</div>

    )

}

export default SearchBar;