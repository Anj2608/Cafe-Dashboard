import { useEffect, useState } from "react";
import DashboardCard from "./DashboardCard";
import config from "../config";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function DashboardOverview() {
  const [expenses, setExpenses] = useState([]);
  const [orders, setOrders] = useState([]);

  const COLORS = [
    "#e1531f",
    "#f1c124",
    "#a4eb47",
    "#47bdf4",
    "#8039ea",
    "#e040d0",
  ];

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/expenses`, {
          method: "GET",
        });

        if (!response.ok) {
          throw new Error("failed to fetch expenses");
        }

        const data = await response.json();
        // console.log("Expenses:", data);

        setExpenses(data);
      } catch (error) {
        console.error("Error fetching expenses:", error);
      }
    };

    const fetchOrders = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/order`);

        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const result = await response.json();

        if (result.success) {
          setOrders(result.data);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchExpense();
    fetchOrders();
  }, []);

  // Total Expense
  const totalExpense = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );

  // Current Month Expense
  const currentDate = new Date();

  const thisMonthExpense = expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.date);
      return (
        expenseDate.getMonth() === currentDate.getMonth() &&
        expenseDate.getFullYear() === currentDate.getFullYear()
      );
    })
    .reduce((total, expense) => total + Number(expense.amount), 0);

  // const thisMonthRevenue = orders
  //   .filter((order) => {
  //     const orderDate = new Date(order.createdAt);

  //     return (
  //       order.payment_status === "paid" &&
  //       orderDate.getMonth() === currentDate.getMonth() &&
  //       orderDate.getFullYear() === currentDate.getFullYear()
  //     );
  //   })
  //   .reduce((total, order) => total + Number(order.total), 0);

  const thisMonthRevenue = orders
  .filter((order) => {
    const orderDate = new Date(order.createdAt);

    return (
      order.order_status === "completed" &&
      !Number.isNaN(orderDate.getTime()) &&
      orderDate.getMonth() === currentDate.getMonth() &&
      orderDate.getFullYear() === currentDate.getFullYear()
    );
  })
  .reduce((total, order) => total + Number(order.total || 0), 0);

  // Category-wise expenses
  const categoryData = Object.values(
    expenses.reduce((result, expense) => {
      const category = expense.category;

      if (!result[category]) {
        result[category] = {
          name: category,
          amount: 0,
        };
      }

      result[category].amount += Number(expense.amount);

      return result;
    }, {}),
  );

  // Monthly expenses
  const monthlyData = Object.values(
    expenses.reduce((result, expense) => {
      const date = new Date(expense.date);

      const month = date.toLocaleString("default", {
        month: "short",
      });

      if (!result[month]) {
        result[month] = {
          month,
          amount: 0,
        };
      }

      result[month].amount += Number(expense.amount);

      return result;
    }, {}),
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#2b1a12]">Dashboard Overview</h1>

      <p className="mt-2 text-gray-600">
        Welcome to your café expense management dashboard.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <DashboardCard
          title="Total Expenses"
          amount={`₹${totalExpense.toLocaleString()}`}
        />

        <DashboardCard
          title="This Month"
          amount={`₹${thisMonthExpense.toLocaleString()}`}
        />

        <DashboardCard
          title="Monthly Revenue"
          amount={`₹${thisMonthRevenue.toLocaleString("en-IN")}`}
        />
      </div>
      {/* Charts */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Category Chart */}

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold text-[#2b1a12] mb-6">
            Expenses by Category
          </h2>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>

                <Tooltip />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Chart */}

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold text-[#2b1a12] mb-6">
            Monthly Expenses
          </h2>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="amount" name="Expenses">
                  {monthlyData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
