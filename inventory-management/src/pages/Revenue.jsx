
import { useEffect, useState } from "react";
import config from "../config";

const PERIODS = [
  { label: "3 Months", value: "3months" },
  { label: "6 Months", value: "6months" },
  { label: "1 Year", value: "1year" },
];

function formatAmount(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function getRevenue(orders, startDate) {
  return orders
    .filter((order) => {
      const date = new Date(order.createdAt);

      return (
        order.order_status === "completed" &&
        !Number.isNaN(date.getTime()) &&
        date >= startDate &&
        date <= new Date()
      );
    })
    .reduce((sum, order) => sum + Number(order.total || 0), 0);
}

function getStartDate(period) {
  const date = new Date();

  if (period === "today") {
    date.setHours(0, 0, 0, 0);
  } else if (period === "month") {
    date.setDate(1);
    date.setHours(0, 0, 0, 0);
  } else if (period === "3months") {
    date.setMonth(date.getMonth() - 3);
  } else if (period === "6months") {
    date.setMonth(date.getMonth() - 6);
  } else if (period === "1year") {
    date.setFullYear(date.getFullYear() - 1);
  }

  return date;
}

export default function Revenue() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("3months");
  const [currentPage, setCurrentPage] = useState(1);
const rowsPerPage = 10;

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const response = await fetch(
          `${config.API_BASE_URL}/order`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Failed to fetch revenue data");
        }

        setOrders(result.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRevenue();
  }, []);

  if (loading) {
    return <p className="p-6">Loading revenue...</p>;
  }

  // Only completed orders count as revenue
  const completedOrders = orders.filter(
    (order) => order.order_status === "completed"
  );

  const todayRevenue = getRevenue(
    completedOrders,
    getStartDate("today")
  );

  const monthlyRevenue = getRevenue(
    completedOrders,
    getStartDate("month")
  );

  const filteredOrders = completedOrders
    .filter((order) => {
      const date = new Date(order.createdAt);

      return (
        !Number.isNaN(date.getTime()) &&
        date >= getStartDate(period) &&
        date <= new Date()
      );
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );

  const selectedRevenue = filteredOrders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const totalPages = Math.ceil(
  filteredOrders.length / rowsPerPage
);

const startIndex = (currentPage - 1) * rowsPerPage;

const paginatedOrders = filteredOrders.slice(
  startIndex,
  startIndex + rowsPerPage
);

  return (
    <section className="p-4 sm:p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#2b1a12]">
          Revenue Management
        </h1>

        <p className="mt-2 text-gray-500">
          Track your cafe sales and revenue.
        </p>
      </div>

      {/* Revenue Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-gray-500">
            Today's Revenue
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#2b1a12]">
            {formatAmount(todayRevenue)}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-gray-500">
            This Month's Revenue
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#2b1a12]">
            {formatAmount(monthlyRevenue)}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-gray-500">
            Total Completed Orders
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#2b1a12]">
            {completedOrders.length}
          </h2>
        </div>

      </div>

      {/* Period Filter */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-xl font-bold text-[#2b1a12]">
              Revenue Report
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View revenue for different periods.
            </p>
          </div>

          <select
            value={period}
            // onChange={(e) => setPeriod(e.target.value)}
            onChange={(e) => {
  setPeriod(e.target.value);
  setCurrentPage(1);
}}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            {PERIODS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

        </div>

        <div className="mt-6 rounded-xl bg-[#f7f1e8] p-5">
          <p className="text-sm text-gray-600">
            Revenue for selected period
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#2b1a12]">
            {formatAmount(selectedRevenue)}
          </h2>
        </div>

      </div>

      {/* Orders Table */}
      <div className="mt-8 overflow-hidden rounded-xl bg-white shadow">

        <div className="border-b p-6">
          <h2 className="text-xl font-bold text-[#2b1a12]">
            Sales History
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Completed orders and dishes sold.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead className="bg-[#f7f1e8] text-[#2b1a12]">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Date</th>
                <th className="p-4">Table</th>
                <th className="p-4">Dishes</th>
                <th className="p-4">Total</th>
              </tr>
            </thead>

            <tbody>
              {/* {filteredOrders.map((order) => ( */}
              {paginatedOrders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4 font-medium">
                    #{order.orderCode || "N/A"}
                  </td>

                  <td className="p-4">
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </td>

                  <td className="p-4">
                    Table {order.table_number}
                  </td>

                  <td className="p-4">
                    <div className="space-y-1">
                      {(order.items || []).map((item, index) => (
                        <p key={item._id || index}>
                          {item.name} × {item.quantity}
                        </p>
                      ))}
                    </div>
                  </td>

                  <td className="p-4 font-semibold text-[#bd8550]">
                    {formatAmount(order.total)}
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="p-8 text-center text-gray-500"
                  >
                    No completed orders found for this period.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
<div className="flex flex-wrap items-center justify-between gap-3 border-t p-4">

  <p className="text-sm text-gray-500">
    Showing {filteredOrders.length === 0 ? 0 : startIndex + 1} to{" "}
    {Math.min(startIndex + rowsPerPage, filteredOrders.length)} of{" "}
    {filteredOrders.length} orders
  </p>

  <div className="flex items-center gap-2">

    <button
      onClick={() =>
        setCurrentPage((prev) => Math.max(prev - 1, 1))
      }
      disabled={currentPage === 1}
      className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Previous
    </button>

    <span className="text-sm font-semibold">
      {currentPage} / {Math.max(totalPages, 1)}
    </span>

    <button
      onClick={() =>
        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
      }
      disabled={currentPage >= totalPages || totalPages === 0}
      className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Next
    </button>

  </div>
</div>

        </div>

      </div>

    </section>
  );
}
