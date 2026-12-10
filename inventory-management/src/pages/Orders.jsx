import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import config from "../config";

const ORDER_STATUSES = ["placed", "completed", "cancelled"];

function formatAmount(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(Number(amount) || 0);
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${config.API_BASE_URL}/order`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch orders");
      }

      if (!Array.isArray(result.data)) {
        throw new Error("Unexpected orders response");
      }

      setOrders(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const changeOrderStatus = async (order, newStatus) => {
    if (newStatus === order.order_status) return;

    try {
      setUpdatingId(order._id);

      // Your existing updateOrder controller accepts order_status in a PUT body.
      const response = await fetch(
        `${config.API_BASE_URL}/order/${order._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_status: newStatus }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update order status");
      }

      setOrders((current) =>
        current.map((existing) =>
          existing._id === order._id ? result.data : existing
        )
      );

      toast.success(`Order marked ${newStatus}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const ordersByTable = orders.reduce((groups, order) => {
    const tableNumber = order.table_number || "Unknown";

    if (!groups[tableNumber]) {
      groups[tableNumber] = [];
    }

    groups[tableNumber].push(order);
    return groups;
  }, {});

  const tableNumbers = Object.keys(ordersByTable).sort(
    (a, b) => Number(a) - Number(b)
  );

  return (
    <section className="p-4 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#2b1a12] sm:text-3xl">
          Order Management
        </h1>

        <button
          type="button"
          onClick={fetchOrders}
          disabled={loading}
          className="rounded-lg bg-[#2b1a12] px-4 py-2 text-white disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      {loading && <p>Loading orders...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && tableNumbers.length === 0 && (
        <p className="rounded-xl bg-white p-6 text-gray-600">
          No orders to show.
        </p>
      )}

      {!loading &&
        !error &&
        tableNumbers.map((tableNumber) => {
          const tableOrders = ordersByTable[tableNumber];

          // Cancelled orders do not contribute to the table amount.
          const tableTotal = tableOrders
            .filter((order) => order.order_status !== "cancelled")
            .reduce((sum, order) => sum + Number(order.total || 0), 0);

          return (
            <div key={tableNumber} className="mb-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-semibold text-[#2b1a12]">
                  Table {tableNumber}
                </h2>

                <p className="font-semibold text-[#2b1a12]">
                  Table total: {formatAmount(tableTotal)}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {tableOrders.map((order) => {
                  const cancelled = order.order_status === "cancelled";
                  const completed = order.order_status === "completed";

                  return (
                    <article
                      key={order._id}
                      className={`rounded-xl bg-white p-5 shadow ${
                        cancelled ? "opacity-60" : ""
                      }`}
                    >
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                          <h3
                            className={`font-semibold text-[#2b1a12] ${
                              cancelled ? "line-through" : ""
                            }`}
                          >
                            {cancelled && "✕ "}
                            Order #{order.orderCode || "Code pending"}
                          </h3>

                          {order.createdAt && (
                            <p className="text-sm text-gray-500">
                              {new Date(order.createdAt).toLocaleString(
                                "en-IN"
                              )}
                            </p>
                          )}
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-sm capitalize ${
                            cancelled
                              ? "bg-red-100 text-red-700"
                              : completed
                                ? "bg-green-100 text-green-700"
                                : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {order.order_status || "placed"}
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {(order.items || []).map((item, index) => (
                          <li
                            key={item._id || index}
                            className={`flex justify-between gap-3 border-b pb-2 text-sm ${
                              cancelled ? "line-through" : ""
                            }`}
                          >
                            <span>
                              {item.name || "Menu item"} × {item.quantity}
                            </span>

                            <span>
                              {formatAmount(
                                item.subtotal ??
                                  Number(item.unitPrice) *
                                    Number(item.quantity),
                                order.currency
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Total for this individual order */}
                      <p className="mt-4 text-right font-bold text-[#2b1a12]">
                        Order total:{" "}
                        {formatAmount(order.total, order.currency)}
                      </p>

                      <label
                        htmlFor={`status-${order._id}`}
                        className="mt-5 block text-sm font-medium"
                      >
                        Change order status
                      </label>

                      <select
                        id={`status-${order._id}`}
                        value={order.order_status || "placed"}
                        onChange={(event) =>
                          changeOrderStatus(order, event.target.value)
                        }
                        disabled={
                          updatingId === order._id || cancelled || completed
                        }
                        className="mt-2 w-full rounded-lg border p-2 disabled:bg-gray-100"
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>

                      {completed && (
                        <div className="mt-5 rounded-lg bg-[#f7f1e8] p-4">
                          <h4 className="font-bold">Bill</h4>
                          <p className="mt-1 text-sm">
                            Table {tableNumber} · Order #
                            {order.orderCode || "Code pending"}
                          </p>

                          <div className="mt-3 space-y-1 text-sm">
                            {(order.items || []).map((item, index) => (
                              <div
                                key={item._id || index}
                                className="flex justify-between gap-3"
                              >
                                <span>
                                  {item.name || "Menu item"} × {item.quantity}
                                </span>
                                <span>
                                  {formatAmount(
                                    item.subtotal ??
                                      Number(item.unitPrice) *
                                        Number(item.quantity),
                                    order.currency
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>

                          <p className="mt-3 border-t pt-2 text-right font-bold">
                            Total: {formatAmount(order.total, order.currency)}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
    </section>
  );
}