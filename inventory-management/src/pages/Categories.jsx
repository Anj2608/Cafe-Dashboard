import CategoryCard from "../components/CategoryCard";

export default function Categories() {
  const categories = [
    "Ingredients",
    "Staff Salary",
    "Rent",
    "Electricity",
    "Gas",
    "Packaging",
    "Cleaning",
    "Equipment",
    "Marketing",
    "Maintenance",
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#2b1a12]">
        Expense Categories
      </h1>

      <p className="mt-2 text-gray-600">
        Manage your café expense categories.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

        {categories.map((category) => (
          <CategoryCard
            key={category}
            name={category}
          />
        ))}

      </div>
    </div>
  );
}