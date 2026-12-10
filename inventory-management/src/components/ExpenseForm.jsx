import { useState } from "react";
import config from "../config";
import toast from "react-hot-toast";

export default function ExpenseForm({ onExpenseAdded }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Ingredients");
  const [date, setDate] = useState("");

  const handleAddExpense = async () => {
    if (!name || !amount || !category || !date) {
      console.log("please fill all the fields.");
      toast.info("Please fill all the fields")
    }

    try {
      const response = await fetch(`${config.API_BASE_URL}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          amount: Number(amount),
          category,
          date,
        }),
      });

      if (!response.ok) {
        throw new Error("failed to add expense");
      }

      const data = await response.json();
      // console.log(data);

      onExpenseAdded();

      setName("");
      setAmount("");
      setCategory("Ingredients");
      setDate("");
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-[#2b1a12] mb-5">
        Add New Expense
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block mb-2">Expense Name</label>

          <input
            type="text"
            placeholder="e.g. Coffee Beans"
            className="w-full border rounded-lg px-4 py-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-2">Amount</label>

          <input
            type="number"
            placeholder="₹0"
            className="w-full border rounded-lg px-4 py-3"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-2">Category</label>

          <select
            className="w-full border rounded-lg px-4 py-3"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Ingredients</option>
            <option>Salary</option>
            <option>Rent</option>
            <option>Electricity</option>
            <option>Packaging</option>
            <option>Maintenance</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-2">Date</label>

          <input
            type="date"
            className="w-full border rounded-lg px-4 py-3"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <button
        onClick={handleAddExpense}
        className="mt-6 bg-[#2b1a12] text-white px-6 py-3 rounded-lg hover:bg-[#43291d]"
      >
        Add Expense
      </button>
    </div>
  );
}
