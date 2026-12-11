

// import { useEffect, useState, useRef } from "react";
// import toast from "react-hot-toast";
// import config from "../config";

// const TABLES = Array.from({ length: 10 }, (_, i) =>
//   String(i + 1).padStart(2, "0")
// );

// const ORDER_STATUSES = ["placed", "completed"];

// function formatAmount(amount, currency = "INR") {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency,
//   }).format(Number(amount) || 0);
// }

// function normalizeTable(number) {
//   return String(number).padStart(2, "0");
// }

// export default function Orders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [updatingId, setUpdatingId] = useState(null);
//   const [selectedTable, setSelectedTable] = useState(null);
//   const knownOrderIds = useRef(new Set());
// const initialLoadDone = useRef(false);

//   // const fetchOrders = async () => {
//   //   try {
//   //     setLoading(true);
//   //     setError("");

//   //     const response = await fetch(`${config.API_BASE_URL}/order`);
//   //     const result = await response.json();

//   //     if (!response.ok || !result.success) {
//   //       throw new Error(result.message || "Failed to fetch orders");
//   //     }

//   //     setOrders(result.data);
//   //   } catch (err) {
//   //     setError(err.message);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

// const fetchOrders = async (silent = false) => {
//   try {
//     if (!silent) {
//       setLoading(true);
//     }

//     setError("");

//     const response = await fetch(`${config.API_BASE_URL}/order`);
//     const result = await response.json();

//     if (!response.ok || !result.success) {
//       throw new Error(result.message || "Failed to fetch orders");
//     }

//     const latestOrders = result.data;

//     // First API call: remember existing orders
//     if (!initialLoadDone.current) {
//       latestOrders.forEach((order) => {
//         knownOrderIds.current.add(order._id);
//       });

//       initialLoadDone.current = true;
//     } else {
//       // Find newly created orders
//       latestOrders.forEach((order) => {
//         if (!knownOrderIds.current.has(order._id)) {
//           knownOrderIds.current.add(order._id);

//           toast(
//             `New order - Table ${order.table_number}`,
//             {
//               duration: 5000,
//               position: "top-right",
//               icon: "🔔",
//               style: {
//                 background: "#2b1a12",
//                 color: "#ffffff",
//                 borderRadius: "10px",
//               },
//             }
//           );
//         }
//       });
//     }

//     setOrders(latestOrders);

//   } catch (err) {
//     if (!silent) {
//       setError(err.message);
//     }
//     console.error("Error fetching orders:", err);
//   } finally {
//     if (!silent) {
//       setLoading(false);
//     }
//   }
// };

//   // useEffect(() => {
//   //   fetchOrders();
//   // }, []);

// useEffect(() => {
//   fetchOrders();

//   const interval = setInterval(() => {
//     fetchOrders(true);
//   }, 10000);

//   return () => clearInterval(interval);
// }, []);

//   const changeOrderStatus = async (order, newStatus) => {
//     if (newStatus === order.order_status) return;

//     try {
//       setUpdatingId(order._id);

//       const response = await fetch(
//         `${config.API_BASE_URL}/order/${order._id}`,
//         {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ order_status: newStatus }),
//         }
//       );

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Failed to update order");
//       }

//       setOrders((current) =>
//         current.map((item) =>
//           item._id === order._id ? result.data : item
//         )
//       );

//       toast.success(`Order marked ${newStatus}`);
//     } catch (err) {
//       toast.error(err.message);
//     } finally {
//       setUpdatingId(null);
//     }
//   };

//   // Group orders according to table number
//   const ordersByTable = orders.reduce((groups, order) => {
//     const table = normalizeTable(order.table_number);

//     if (!groups[table]) groups[table] = [];

//     groups[table].push(order);
//     return groups;
//   }, {});

//   // Calculate table information

// const getTableInfo = (table) => {
//   const tableOrders = ordersByTable[table] || [];

//   // Find the current active order for this table
//   const activeOrders = tableOrders
//     .filter((order) => order.order_status === "placed")
//     .sort(
//       (a, b) =>
//         new Date(b.updatedAt || b.createdAt) -
//         new Date(a.updatedAt || a.createdAt)
//     );

//   const currentOrder = activeOrders[0] || null;

//   return {
//     tableOrders,
//     currentOrder,
//     activeOrders,
//     occupied: !!currentOrder,
//   };
// };


//   const selectedInfo = selectedTable
//     ? getTableInfo(selectedTable)
//     : null;

//   return (
//     <section className="p-4 sm:p-6">

//       {/* Header */}
//       <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-[#2b1a12]">
//             Order Management
//           </h1>
//           <p className="mt-2 text-gray-500">
//             Manage your cafe tables and customer orders.
//           </p>
//         </div>

//         <button
//           onClick={fetchOrders}
//           disabled={loading}
//           className="rounded-lg bg-[#2b1a12] px-5 py-2 text-white disabled:opacity-50"
//         >
//           Refresh
//         </button>
//       </div>

//       {/* Loading and Error */}
//       {loading && <p>Loading tables...</p>}
//       {error && <p className="text-red-600">{error}</p>}

//       {!loading && !error && (
//         <>
//           {/* Summary */}
//           <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

//             <div className="rounded-xl bg-white p-5 shadow">
//               <p className="text-sm text-gray-500">Total Tables</p>
//               <h2 className="mt-2 text-3xl font-bold text-[#2b1a12]">
//                 {TABLES.length}
//               </h2>
//             </div>

//             <div className="rounded-xl bg-white p-5 shadow">
//               <p className="text-sm text-gray-500">Occupied Tables</p>
//               <h2 className="mt-2 text-3xl font-bold text-red-600">
//                 {TABLES.filter(
//                   (table) => getTableInfo(table).occupied
//                 ).length}
//               </h2>
//             </div>

//             <div className="rounded-xl bg-white p-5 shadow">
//               <p className="text-sm text-gray-500">Empty Tables</p>
//               <h2 className="mt-2 text-3xl font-bold text-green-600">
//                 {TABLES.filter(
//                   (table) => !getTableInfo(table).occupied
//                 ).length}
//               </h2>
//             </div>

//           </div>

//           {/* Table Grid */}
//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

//             {TABLES.map((table) => {
//               const info = getTableInfo(table);

//               return (
//                 <button
//                   key={table}
//                   type="button"
//                   disabled={!info.occupied}
//                   onClick={() => setSelectedTable(table)}
//                   className={`rounded-2xl border bg-white p-6 text-left shadow-sm transition ${
//                     info.occupied
//                       ? "cursor-pointer border-red-200 hover:-translate-y-1 hover:shadow-lg"
//                       : "cursor-not-allowed border-gray-200 opacity-80"
//                   }`}
//                 >
//                   <div className="flex items-center justify-between">
//                     <h2 className="text-xl font-bold text-[#2b1a12]">
//                       Table {table}
//                     </h2>

//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                         info.occupied
//                           ? "bg-red-100 text-red-700"
//                           : "bg-green-100 text-green-700"
//                       }`}
//                     >
//                       {info.occupied ? "Occupied" : "Empty"}
//                     </span>
//                   </div>

//                   <div className="mt-6">
//                     <p className="text-sm text-gray-500">
//                       Active Orders
//                     </p>
//                     <p className="mt-1 text-2xl font-bold text-[#2b1a12]">
//                       {info.currentOrder ? 1 : 0}
//                     </p>
//                   </div>

//                   {/* <div className="mt-4 border-t pt-4">
//                     <p className="text-sm text-gray-500">
//                       Current Bill
//                     </p>
//                     <p className="mt-1 text-lg font-bold text-[#bd8550]">
//                       {formatAmount(info.total)}
//                     </p>
//                   </div> */}

//                   {info.occupied && (
//                     <p className="mt-4 text-sm font-semibold text-[#bd8550]">
//                       View Orders →
//                     </p>
//                   )}
//                 </button>
//               );
//             })}

//           </div>
//         </>
//       )}

//       {/* Table Orders Modal */}
//       {selectedTable && selectedInfo && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
//           onClick={() => setSelectedTable(null)}
//         >
//           <div
//             className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#f7f1e8] p-6"
//             onClick={(e) => e.stopPropagation()}
//           >

//             {/* Modal Header */}
//             <div className="mb-6 flex items-center justify-between">
//               <div>
//                 <h2 className="text-2xl font-bold text-[#2b1a12]">
//                   Table {selectedTable}
//                 </h2>
//                 <p className="text-sm text-gray-500">
//                   Orders and bill details
//                 </p>
//               </div>

//               <button
//                 onClick={() => setSelectedTable(null)}
//                 className="rounded-lg bg-white px-3 py-2 text-xl"
//               >
//                 ✕
//               </button>
//             </div>

//             {/* Order List */}
//             {/* <div className="space-y-4">
//               {selectedInfo.tableOrders.map((order) => (
//                 <div
//                   key={order._id}
//                   className="rounded-xl bg-white p-5 shadow-sm"
//                 >
//                   <div className="flex flex-wrap items-center justify-between gap-3">
//                     <div>
//                       <h3 className="font-bold text-[#2b1a12]">
//                         Order #{order.orderCode || "Pending"}
//                       </h3>
//                       <p className="text-xs text-gray-500">
//                         {order.createdAt
//                           ? new Date(order.createdAt).toLocaleString("en-IN")
//                           : ""}
//                       </p>
//                     </div>

//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                         order.order_status === "placed"
//                           ? "bg-amber-100 text-amber-800"
//                           : order.order_status === "completed"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {order.order_status}
//                     </span>
//                   </div>

                 
//                   <div className="mt-4 space-y-3">
//                     {(order.items || []).map((item, index) => (
//                       <div
//                         key={item._id || index}
//                         className="flex justify-between gap-3 border-b pb-2 text-sm"
//                       >
//                         <span>
//                           {item.name} × {item.quantity}
//                         </span>

//                         <span>
//                           {formatAmount(
//                             item.subtotal ??
//                               Number(item.unitPrice) * Number(item.quantity),
//                             order.currency
//                           )}
//                         </span>
//                       </div>
//                     ))}
//                   </div>

//                   <p className="mt-3 text-right font-bold text-[#2b1a12]">
//                     Order Total: {formatAmount(order.total, order.currency)}
//                   </p>

                
//                   <label className="mt-4 block text-sm font-medium">
//                     Update Order Status
//                   </label>

//                   <select
//                     value={order.order_status || "placed"}
//                     onChange={(e) =>
//                       changeOrderStatus(order, e.target.value)
//                     }
//                     disabled={
//                       updatingId === order._id ||
//                       ["completed", "cancelled"].includes(order.order_status)
//                     }
//                     className="mt-2 w-full rounded-lg border p-2 disabled:bg-gray-100"
//                   >
//                     {ORDER_STATUSES.map((status) => (
//                       <option key={status} value={status}>
//                         {status.charAt(0).toUpperCase() + status.slice(1)}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               ))}
//             </div> */}

              
// <div className="space-y-4">
//   {selectedInfo.currentOrder ? (
//     (() => {
//       const order = selectedInfo.currentOrder;

//       return (
//         <div
//           key={order._id}
//           className="rounded-xl bg-white p-5 shadow-sm"
//         >
//           <div className="flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h3 className="font-bold text-[#2b1a12]">
//                 Order #{order.orderCode}
//               </h3>

//               <p className="text-xs text-gray-500">
//                 {new Date(order.createdAt).toLocaleString("en-IN")}
//               </p>
//             </div>

//             <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
//               order.order_status === "placed"
//                 ? "bg-amber-100 text-amber-800"
//                 : "bg-gray-100 text-gray-700"
//             }`}>
//               {order.order_status}
//             </span>
//           </div>

//           {/* Payment Status */}
//           <div className="mt-4">
//             <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
//               order.payment_status === "paid"
//                 ? "bg-green-100 text-green-700"
//                 : "bg-red-100 text-red-700"
//             }`}>
//               Payment: {order.payment_status}
//             </span>
//           </div>

//           {/* All dishes in the same order */}
//           <div className="mt-5 space-y-3">
//             {order.items.map((item, index) => (
//               <div
//                 key={item._id || index}
//                 className="flex justify-between gap-3 border-b pb-2 text-sm"
//               >
//                 <span>
//                   {item.name} × {item.quantity}
//                 </span>

//                 <span>
//                   {formatAmount(item.subtotal, order.currency)}
//                 </span>
//               </div>
//             ))}
//           </div>

//           <p className="mt-4 text-right font-bold text-[#2b1a12]">
//             Total: {formatAmount(order.total, order.currency)}
//           </p>

//           {/* Update Status */}
//           <label className="mt-4 block text-sm font-medium">
//             Update Order Status
//           </label>

//           <select
//             value={order.order_status}
//             onChange={(e) =>
//               changeOrderStatus(order, e.target.value)
//             }
//             disabled={
//               updatingId === order._id ||
//               ["completed"].includes(order.order_status)
//             }
//             className="mt-2 w-full rounded-lg border p-2 disabled:bg-gray-100"
//           >
//             {ORDER_STATUSES.map((status) => (
//               <option key={status} value={status}>
//                 {status.charAt(0).toUpperCase() + status.slice(1)}
//               </option>
//             ))}
//           </select>
//         </div>
//       );
//     })()
//   ) : (
//     <p className="rounded-xl bg-white p-5 text-gray-500">
//       No active order for this table.
//     </p>
//   )}
// </div>


//             {/* Combined Bill */}
//             <div className="mt-6 rounded-xl bg-[#2b1a12] p-5 text-white">
//               <p className="text-sm text-gray-300">
//                 Combined Table Bill
//               </p>

//               <h2 className="mt-2 text-3xl font-bold">
//                 {/* {formatAmount(selectedInfo.total)} */}
//               {formatAmount(
//   selectedInfo.currentOrder?.total || 0,
//   selectedInfo.currentOrder?.currency || "INR"
// )}
//               </h2>

//               <p className="mt-2 text-xs text-gray-300">
//                 Includes all non-cancelled orders for this table.
//               </p>
//             </div>

//           </div>
//         </div>
//       )}

//     </section>
//   );
// }
























import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import config from "../config";

const TABLES = Array.from({ length: 10 }, (_, i) =>
  String(i + 1).padStart(2, "0")
);

const ORDER_STATUSES = ["placed", "completed"];

function formatAmount(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(Number(amount) || 0);
}

function normalizeTable(number) {
  return String(number).padStart(2, "0");
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedTable, setSelectedTable] = useState(null);

  // Store previous item data to detect additional dishes
  const knownOrderSnapshots = useRef(new Map());
  const initialLoadDone = useRef(false);

  // Fetch orders
  const fetchOrders = async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
      }

      setError("");

      const response = await fetch(
        `${config.API_BASE_URL}/order`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to fetch orders"
        );
      }

      const latestOrders = result.data;

      // First API call: remember existing orders without notifications
      if (!initialLoadDone.current) {
        latestOrders.forEach((order) => {
          knownOrderSnapshots.current.set(
            order._id,
            JSON.stringify(order.items)
          );
        });

        initialLoadDone.current = true;
      } else {
        latestOrders.forEach((order) => {
          const currentItems = JSON.stringify(order.items);

          const previousItems =
            knownOrderSnapshots.current.get(order._id);

          // New order
          if (previousItems === undefined) {
            toast(
              `New order - Table ${order.table_number} (#${order.orderCode})`,
              {
                duration: 5000,
                position: "top-right",
                icon: "🔔",
                style: {
                  background: "#2b1a12",
                  color: "#ffffff",
                  borderRadius: "10px",
                },
              }
            );
          }
          // Additional dishes in an existing order
          else if (previousItems !== currentItems) {
            toast(
              `Additional items received - Table ${order.table_number} (#${order.orderCode})`,
              {
                duration: 5000,
                position: "top-right",
                icon: "🍽️",
                style: {
                  background: "#2b1a12",
                  color: "#ffffff",
                  borderRadius: "10px",
                },
              }
            );
          }

          knownOrderSnapshots.current.set(
            order._id,
            currentItems
          );
        });
      }

      setOrders(latestOrders);
    } catch (err) {
      if (!silent) {
        setError(err.message);
      }

      console.error("Error fetching orders:", err);
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };

  // Initial fetch and automatic polling
  useEffect(() => {
    fetchOrders();

    const interval = setInterval(() => {
      fetchOrders(true);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Change order status manually
  const changeOrderStatus = async (order, newStatus) => {
    if (
      newStatus === order.order_status ||
      updatingId === order._id
    ) {
      return;
    }

    try {
      setUpdatingId(order._id);

      const response = await fetch(
        `${config.API_BASE_URL}/order/${order._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            order_status: newStatus,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to update order"
        );
      }

      setOrders((current) =>
        current.map((item) =>
          item._id === order._id ? result.data : item
        )
      );

      toast.success(
        newStatus === "completed"
          ? "Order completed. Table is now available!"
          : "Order status updated"
      );
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Group orders according to table number
  const ordersByTable = orders.reduce((groups, order) => {
    const table = normalizeTable(order.table_number);

    if (!groups[table]) {
      groups[table] = [];
    }

    groups[table].push(order);

    return groups;
  }, {});

  // Get the active order for each table
  const getTableInfo = (table) => {
    const tableOrders = ordersByTable[table] || [];

    const activeOrders = tableOrders
      .filter((order) => order.order_status === "placed")
      .sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt) -
          new Date(a.updatedAt || a.createdAt)
      );

    const currentOrder = activeOrders[0] || null;

    return {
      tableOrders,
      currentOrder,
      occupied: Boolean(currentOrder),
    };
  };

  const selectedInfo = selectedTable
    ? getTableInfo(selectedTable)
    : null;

  return (
    <section className="p-4 sm:p-6">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#2b1a12]">
            Order Management
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your cafe tables and customer orders.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchOrders(false)}
          disabled={loading}
          className="rounded-lg bg-[#2b1a12] px-5 py-2 text-white disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      {/* Loading and Error */}
      {loading && <p>Loading tables...</p>}

      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <>
          {/* Summary Cards */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow">
              <p className="text-sm text-gray-500">
                Total Tables
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#2b1a12]">
                {TABLES.length}
              </h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow">
              <p className="text-sm text-gray-500">
                Occupied Tables
              </p>

              <h2 className="mt-2 text-3xl font-bold text-red-600">
                {
                  TABLES.filter(
                    (table) => getTableInfo(table).occupied
                  ).length
                }
              </h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow">
              <p className="text-sm text-gray-500">
                Empty Tables
              </p>

              <h2 className="mt-2 text-3xl font-bold text-green-600">
                {
                  TABLES.filter(
                    (table) => !getTableInfo(table).occupied
                  ).length
                }
              </h2>
            </div>
          </div>

          {/* Table Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TABLES.map((table) => {
              const info = getTableInfo(table);
              const order = info.currentOrder;

              return (
                <button
                  key={table}
                  type="button"
                  disabled={!info.occupied}
                  onClick={() => setSelectedTable(table)}
                  className={`rounded-2xl border bg-white p-6 text-left shadow-sm transition ${
                    info.occupied
                      ? "cursor-pointer border-red-200 hover:-translate-y-1 hover:shadow-lg"
                      : "cursor-not-allowed border-gray-200 opacity-80"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#2b1a12]">
                      Table {table}
                    </h2>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        info.occupied
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {info.occupied ? "Occupied" : "Empty"}
                    </span>
                  </div>

                  <div className="mt-6">
                    <p className="text-sm text-gray-500">
                      Active Orders
                    </p>

                    <p className="mt-1 text-2xl font-bold text-[#2b1a12]">
                      {order ? 1 : 0}
                    </p>
                  </div>

                  {order && (
                    <>
                      <div className="mt-4 border-t pt-4">
                        <p className="text-sm text-gray-500">
                          Order #{order.orderCode}
                        </p>

                        <p className="mt-1 font-bold text-[#bd8550]">
                          {formatAmount(
                            order.total,
                            order.currency
                          )}
                        </p>
                      </div>

                      <p className="mt-4 text-sm font-semibold text-[#bd8550]">
                        View Order →
                      </p>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Table Order Modal */}
      {selectedTable && selectedInfo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedTable(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#f7f1e8] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[#2b1a12]">
                  Table {selectedTable}
                </h2>

                <p className="text-sm text-gray-500">
                  Order and bill details
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTable(null)}
                className="rounded-lg bg-white px-3 py-2 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Current Active Order */}
            {selectedInfo.currentOrder ? (
              (() => {
                const order = selectedInfo.currentOrder;

                return (
                  <div
                    key={order._id}
                    className="rounded-xl bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-[#2b1a12]">
                          Order #{order.orderCode}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {new Date(
                            order.createdAt
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        {order.order_status}
                      </span>
                    </div>

                    {/* Payment Status */}
                    <div className="mt-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.payment_status === "paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        Payment: {order.payment_status}
                      </span>
                    </div>

                    {/* Order Items */}
                    <div className="mt-5 space-y-3">
                      {(order.items || []).map(
                        (item, index) => (
                          <div
                            key={item._id || index}
                            className="flex justify-between gap-3 border-b pb-2 text-sm"
                          >
                            <span>
                              {item.name} × {item.quantity}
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
                        )
                      )}
                    </div>

                    {/* Total */}
                    <div className="mt-5 flex justify-between border-t pt-4 font-bold text-[#2b1a12]">
                      <span>Final Bill</span>

                      <span>
                        {formatAmount(
                          order.total,
                          order.currency
                        )}
                      </span>
                    </div>

                    {/* Manual Completion */}
                    <div className="mt-6">
                      <label className="block text-sm font-semibold text-[#2b1a12]">
                        Update Order Status
                      </label>

                      <select
                        value={order.order_status}
                        onChange={(e) =>
                          changeOrderStatus(
                            order,
                            e.target.value
                          )
                        }
                        disabled={
                          updatingId === order._id ||
                          order.order_status === "completed"
                        }
                        className="mt-2 w-full rounded-lg border p-3 disabled:bg-gray-100"
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status === "placed"
                              ? "Placed"
                              : "Completed"}
                          </option>
                        ))}
                      </select>

                      <p className="mt-2 text-xs text-gray-500">
                        Mark this order as Completed only after
                        receiving the customer's payment.
                      </p>

                      {updatingId === order._id && (
                        <p className="mt-2 text-sm text-gray-500">
                          Updating order...
                        </p>
                      )}
                    </div>
                  </div>
                );
              })()
            ) : (
              <p className="rounded-xl bg-white p-5 text-gray-500">
                No active order for this table. The table is
                available for new customers.
              </p>
            )}

            {/* Combined Bill */}
            <div className="mt-6 rounded-xl bg-[#2b1a12] p-5 text-white">
              <p className="text-sm text-gray-300">
                Current Table Bill
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                {formatAmount(
                  selectedInfo.currentOrder?.total || 0,
                  selectedInfo.currentOrder?.currency || "INR"
                )}
              </h2>

              <p className="mt-2 text-xs text-gray-300">
                Includes all items in this table's active order.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedTable(null)}
              className="mt-5 w-full rounded-lg border border-[#2b1a12] px-5 py-3 font-semibold text-[#2b1a12]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
