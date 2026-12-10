export default function DashboardCard({ title, amount }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-2 text-[#2b1a12]">
        {amount}
      </h2>
    </div>
  );
}