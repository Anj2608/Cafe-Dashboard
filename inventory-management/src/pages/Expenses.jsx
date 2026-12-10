import { useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";

export default function Expenses() {
  const [refreshExpenses, setRefreshExpenses] = useState(false);

  const handleExpenseAdded = () => { setRefreshExpenses((prev) => !prev); };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#2b1a12]">
        Expenses
      </h1>

      <p className="mt-2 text-gray-600">
        Manage your café expenses.
      </p>

      <div className="mt-8">
        <ExpenseForm onExpenseAdded={handleExpenseAdded}/>
      </div>

      <div className="mt-8">
        <ExpenseTable refreshExpenses={refreshExpenses}/>
      </div>
    </div>
  );
}