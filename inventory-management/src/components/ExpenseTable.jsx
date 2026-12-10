import { useEffect, useState } from "react";
import config from "../config";

export default function ExpenseTable({ refreshExpenses }) {
  const [expenses, setExpenses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Get all expenses
  useEffect(() => {
    const fetchExpenses = async () => {
      const response = await fetch(`${config.API_BASE_URL}/expenses`, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("failed to fetch expenses");
      }

      const data = await response.json();
      // console.log("get expense detail", data);

      // Sort by date - latest first
      const sortedExpenses = [...data].sort(
        (a, b) => new Date(b.date) - new Date(a.date),
      );

      setExpenses(sortedExpenses);
    };

    fetchExpenses();
  }, [refreshExpenses]);

  // pagination logic start

  // calculate total number of pages
  const totalPages = Math.ceil(expenses.length / rowsPerPage);
  // console.log("totalPages", totalPages);

  // calculate starting index
  const startIndex = (currentPage - 1) * rowsPerPage;
  // console.log("startIndex", startIndex);

  // Get expenses for current Page
  const currentExpenses = expenses.slice(startIndex, startIndex + rowsPerPage);
  // console.log("currentExpenses", currentExpenses);

  // Go to next page
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Go to previous page
  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // pagination logic end

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-5">Recent Expenses</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Expense</th>
              <th className="py-3">Category</th>
              <th className="py-3">Amount</th>
              <th className="py-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {" "}
            {currentExpenses.length > 0 ? (
              currentExpenses.map((expense) => (
                <tr key={expense._id} className="border-b">
                  {" "}
                  <td className="py-4"> {expense.name} </td>{" "}
                  <td className="py-4"> {expense.category} </td>{" "}
                  <td className="py-4 font-semibold">
                    {" "}
                    ₹{Number(expense.amount).toLocaleString()}{" "}
                  </td>{" "}
                  <td className="py-4">
                    {" "}
                    {new Date(expense.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                  </td>{" "}
                </tr>
              ))
            ) : (
              <tr>
                {" "}
                <td colSpan="4" className="py-6 text-center text-gray-500">
                  {" "}
                  No expenses found{" "}
                </td>{" "}
              </tr>
            )}{" "}
          </tbody>
        </table>
      </div>

      {/* pagination UI */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg border ${currentPage === 1 ? "text-gray-400 cursor-not-allowed" : "text-[#2b1a12] hover:bg-gray-100"}`}
          >
            Prev
          </button>

          <span className="text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg border ${currentPage === totalPages ? "text-gray-400 cursor-not-allowed" : "text-[#2b1a12] hover:bg-gray-100"}`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
