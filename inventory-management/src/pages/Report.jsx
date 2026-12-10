import ReportCard from "../components/ReportCard";

export default function Reports() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#2b1a12]">
        Reports
      </h1>

      <p className="mt-2 text-gray-600">
        View your café expense reports.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <ReportCard
          title="Daily Report"
          description="View today's expenses"
        />

        <ReportCard
          title="Monthly Report"
          description="View this month's expenses"
        />

        <ReportCard
          title="Category Report"
          description="Compare expenses by category"
        />

      </div>
    </div>
  );
}