export default function CategoryCard({ name }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="text-lg font-semibold text-[#2b1a12]">
        {name}
      </h3>

      <p className="text-gray-500 mt-2">
        Manage {name.toLowerCase()} expenses
      </p>
    </div>
  );
}