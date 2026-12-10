import { useState } from "react";
import Navbar from "../components/Navbar";
import config from "../config";
import toast from "react-hot-toast";
import { useCartStore } from "../store/useCartStore";

export default function Cart() {
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const tableFromUrl = new URLSearchParams(window.location.search).get("table");
  const validTable = /^(0[1-9]|10)$/.test(tableFromUrl ?? "");

  const cartTable = useCartStore((state) => state.tableNumber);
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const belongsToThisTable = validTable && cartTable === tableFromUrl;
  const visibleItems = belongsToThisTable ? items : [];

  const estimatedTotal = visibleItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const currency = visibleItems[0]?.currency ?? "INR";

  async function placeOrder() {
    if (!belongsToThisTable || visibleItems.length === 0 || submitting) {
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(`${config.API_BASE_URL}/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table_number: tableFromUrl,
          items: visibleItems.map((item) => ({
            menuId: item.menuId,
            quantity: item.quantity,
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not place order");
      }

      setPlacedOrder(result.data);
      clearCart();
      toast.success("Order placed successfully");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f1e8]">
      <Navbar />

      <main className="mx-auto max-w-2xl px-4 py-24">
        <h1 className="font-serif text-3xl font-bold text-[#2b1a12]">
          Your Cart
        </h1>

        {placedOrder ? (
          <div className="mt-6 rounded-xl bg-white p-6 shadow">
            <h2 className="text-xl font-bold">Order placed!</h2>
            <p className="mt-2">Table {placedOrder.table_number}</p>
            {/* <p>Order ID: {placedOrder._id}</p> */}
            <p>Order number: #{placedOrder.orderCode || "Code pending"}</p>
            <p className="mt-2 font-semibold">
              Total: {placedOrder.currency} {placedOrder.total}
            </p>
            <p className="mt-2">Please pay at the counter.</p>
          </div>
        ) : !validTable ? (
          <p className="mt-6 text-red-600">
            Scan the QR code on your table to start an order.
          </p>
        ) : !belongsToThisTable ? (
          <p className="mt-6 text-red-600">
            This cart belongs to another table. Scan this table’s QR code again.
          </p>
        ) : visibleItems.length === 0 ? (
          <div className="mt-6">
            <p>Your cart is empty.</p>
            <a
              href={`/menu?table=${tableFromUrl}`}
              className="mt-3 inline-block text-[#bd8550] underline"
            >
              Browse the menu
            </a>
          </div>
        ) : (
          <>
            <p className="mt-2 font-semibold">Table {tableFromUrl}</p>

            <div className="mt-6 space-y-3">
              {visibleItems.map((item) => (
                <div
                  key={item.menuId}
                  className="flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow"
                >
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-sm text-gray-600">
                      {item.currency} {item.price} each
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => decreaseItem(item.menuId)}
                      className="h-9 w-9 rounded-full border text-lg"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => addItem({ ...item, _id: item.menuId })}
                      className="h-9 w-9 rounded-full bg-[#2b1a12] text-lg text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-right text-xl font-bold">
              Estimated total: {currency} {estimatedTotal}
            </p>

            <a
              href={`/menu?table=${tableFromUrl}`}
              className="mt-6 inline-block text-[#bd8550] underline"
            >
              Add more items
            </a>

            <button
              type="button"
              onClick={placeOrder}
              disabled={submitting}
              className="mt-5 block w-full rounded-lg bg-[#2b1a12] px-5 py-3 font-semibold text-white disabled:opacity-50"
            >
              {submitting ? "Placing order..." : "Place Order"}
            </button>
          </>
        )}
      </main>
    </div>
  );
}