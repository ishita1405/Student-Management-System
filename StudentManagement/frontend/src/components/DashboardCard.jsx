import {
  FaArrowTrendUp,
  FaArrowTrendDown
} from "react-icons/fa6";

const DashboardCard = ({
  title,
  value,
  icon,
  color = "from-blue-500 to-indigo-600",
  percentage = 0,
  increase = true,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

      {/* Decorative Background */}
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-slate-100 opacity-50"></div>

      {/* Registry Stamp */}
      <div className="absolute top-4 right-4 rotate-12 border-2 border-red-400 rounded-full px-3 py-1 text-[10px] font-bold text-red-500 uppercase tracking-widest">
        Verified
      </div>

      <div className="p-6">

        <div className="flex justify-between items-start">

          <div>

            <p className="uppercase tracking-widest text-xs text-gray-400">
              {title}
            </p>

            <h2 className="text-4xl font-bold mt-3 text-slate-800">
              {value}
            </h2>

          </div>

          <div
            className={`h-16 w-16 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center text-white text-3xl shadow-lg`}
          >
            {icon}
          </div>

        </div>

        <div className="mt-8 flex items-center justify-between">

          <div
            className={`flex items-center gap-2 text-sm font-semibold ${
              increase
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {increase ? (
              <FaArrowTrendUp />
            ) : (
              <FaArrowTrendDown />
            )}

            {percentage}%

          </div>

          <span className="text-xs text-gray-400 tracking-wide">
            Compared to last month
          </span>

        </div>

      </div>

      {/* Bottom Accent */}
      <div
        className={`h-2 bg-gradient-to-r ${color}`}
      ></div>

    </div>
  );
};

export default DashboardCard;