const Loader = ({
  text = "Loading Records..."
}) => {

  return (

<div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex justify-center items-center z-50">

<div className="bg-white rounded-3xl shadow-2xl p-10 flex flex-col items-center gap-6">

<div className="relative">

<div className="h-20 w-20 rounded-full border-4 border-slate-200"></div>

<div className="absolute inset-0 h-20 w-20 rounded-full border-4 border-transparent border-t-blue-600 border-r-indigo-600 animate-spin"></div>

<div className="absolute inset-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"></div>

</div>

<div className="text-center">

<h2 className="font-bold text-xl text-slate-700">

{text}

</h2>

<p className="text-sm text-gray-500 mt-2">

Please wait while we fetch academic records.

</p>

</div>

<div className="flex gap-2">

<div className="h-3 w-3 rounded-full bg-blue-500 animate-bounce"></div>

<div
className="h-3 w-3 rounded-full bg-indigo-500 animate-bounce"
style={{ animationDelay: "0.15s" }}
></div>

<div
className="h-3 w-3 rounded-full bg-purple-500 animate-bounce"
style={{ animationDelay: "0.3s" }}
></div>

</div>

</div>

</div>

  );

};

export default Loader;