export default function ReportCard({
  title,
  description,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-semibold text-[#2b1a12]">
        {title}
      </h2>

      <p className="text-gray-500 mt-2">
        {description}
      </p>

      <button className="mt-5 text-[#c8945b] font-semibold">
        View Report →
      </button>

    </div>
  );
}