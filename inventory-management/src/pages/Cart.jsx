
// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import config from "../config";
// import toast from "react-hot-toast";
// import { useCartStore } from "../store/useCartStore";

// export default function Cart() {
//   const [submitting, setSubmitting] = useState(false);
//   const [paying, setPaying] = useState(false);
//   const [pendingPaymentOrder, setPendingPaymentOrder] = useState(null);
//   const [placedOrder, setPlacedOrder] = useState(null);
//   const [paymentMethod, setPaymentMethod] = useState("UPI");

//   const tableFromUrl = new URLSearchParams(window.location.search).get("table");
//   const validTable = /^(0[1-9]|10)$/.test(tableFromUrl ?? "");

//   const cartTable = useCartStore((state) => state.tableNumber);
//   const items = useCartStore((state) => state.items);
//   const addItem = useCartStore((state) => state.addItem);
//   const decreaseItem = useCartStore((state) => state.decreaseItem);
//   const clearCart = useCartStore((state) => state.clearCart);

//   const belongsToThisTable = validTable && cartTable === tableFromUrl;
//   const visibleItems = belongsToThisTable ? items : [];

//   const estimatedTotal = visibleItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const currency = visibleItems[0]?.currency ?? "INR";

//   // STEP 1: Create or update the order
//   async function placeOrder() {
//     if (!belongsToThisTable || visibleItems.length === 0 || submitting) {
//       return;
//     }

//     try {
//       setSubmitting(true);

//       const response = await fetch(`${config.API_BASE_URL}/order`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           table_number: tableFromUrl,
//           items: visibleItems.map((item) => ({
//             menuId: item.menuId,
//             quantity: item.quantity,
//           })),
//         }),
//       });

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Could not place order");
//       }

//       // Save order and show payment screen
//       setPendingPaymentOrder(result.data);
//       toast.success("Order created! Please complete payment.");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   // STEP 2: Simulate payment
//   async function handlePayment() {
//     if (!pendingPaymentOrder || paying) return;

//     try {
//       setPaying(true);

//       const response = await fetch(
//         `${config.API_BASE_URL}/order/${pendingPaymentOrder._id}/demo-payment`,
//         {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Payment failed");
//       }

//       // Payment successful
//       setPlacedOrder(result.data);
//       setPendingPaymentOrder(null);
//       clearCart();

//       toast.success("Payment successful!");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setPaying(false);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-[#f7f1e8]">
//       <Navbar />

//       <main className="mx-auto max-w-2xl px-4 py-24">
//         <h1 className="font-serif text-3xl font-bold text-[#2b1a12]">
//           Your Cart
//         </h1>

//         {/* PAYMENT SUCCESS */}
//         {placedOrder ? (
//           <div className="mt-6 rounded-2xl bg-white p-6 text-center shadow">
//             <div className="text-5xl">✓</div>

//             <h2 className="mt-3 text-2xl font-bold text-green-700">
//               Payment Successful!
//             </h2>

//             <p className="mt-4">
//               Table {placedOrder.table_number}
//             </p>

//             <p className="mt-2 text-lg font-bold">
//               Order number: #{placedOrder.orderCode}
//             </p>

//             <p className="mt-2 font-semibold">
//               Total Paid: {placedOrder.currency} {placedOrder.total}
//             </p>

//             <p className="mt-3 text-sm text-gray-600">
//               Your order has been sent to the kitchen.
//             </p>

//             <a
//               href={`/menu?table=${tableFromUrl}`}
//               className="mt-6 inline-block rounded-lg bg-[#2b1a12] px-6 py-3 text-white"
//             >
//               Order More Items
//             </a>
//           </div>

//         ) : pendingPaymentOrder ? (

//           /* PAYMENT SCREEN */
//           <div className="mt-6 rounded-2xl bg-white p-6 shadow">
//             <h2 className="text-2xl font-bold text-[#2b1a12]">
//               Complete Your Payment
//             </h2>

//             <div className="mt-5 rounded-lg bg-[#f7f1e8] p-4">
//               <p>Table: {pendingPaymentOrder.table_number}</p>
//               <p className="mt-2">
//                 Order Number: #{pendingPaymentOrder.orderCode}
//               </p>

//               <p className="mt-3 text-xl font-bold">
//                 Amount: {pendingPaymentOrder.currency}{" "}
//                 {pendingPaymentOrder.total}
//               </p>
//             </div>

//             <h3 className="mt-6 font-semibold">Select Payment Method</h3>

//             <div className="mt-3 space-y-3">
//               {["UPI", "Credit / Debit Card", "Cash"].map((method) => (
//                 <label
//                   key={method}
//                   className="flex cursor-pointer items-center gap-3 rounded-lg border p-4"
//                 >
//                   <input
//                     type="radio"
//                     name="payment"
//                     value={method}
//                     checked={paymentMethod === method}
//                     onChange={(e) => setPaymentMethod(e.target.value)}
//                   />
//                   {method}
//                 </label>
//               ))}
//             </div>

//             <p className="mt-4 text-xs text-gray-500">
//               Demo mode: No actual payment will be collected.
//             </p>

//             <button
//               type="button"
//               onClick={handlePayment}
//               disabled={paying}
//               className="mt-6 w-full rounded-lg bg-[#2b1a12] px-5 py-3 font-semibold text-white disabled:opacity-50"
//             >
//               {paying ? "Processing..." : `Pay ${currency} ${pendingPaymentOrder.total}`}
//             </button>
//           </div>

//         ) : !validTable ? (

//           <p className="mt-6 text-red-600">
//             Scan the QR code on your table to start an order.
//           </p>

//         ) : !belongsToThisTable ? (

//           <p className="mt-6 text-red-600">
//             This cart belongs to another table. Scan this table’s QR code again.
//           </p>

//         ) : visibleItems.length === 0 ? (

//           <div className="mt-6">
//             <p>Your cart is empty.</p>
//             <a
//               href={`/menu?table=${tableFromUrl}`}
//               className="mt-3 inline-block text-[#bd8550] underline"
//             >
//               Browse the menu
//             </a>
//           </div>

//         ) : (

//           /* CART ITEMS */
//           <>
//             <p className="mt-2 font-semibold">Table {tableFromUrl}</p>

//             <div className="mt-6 space-y-3">
//               {visibleItems.map((item) => (
//                 <div
//                   key={item.menuId}
//                   className="flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow"
//                 >
//                   <div>
//                     <h2 className="font-semibold">{item.name}</h2>
//                     <p className="text-sm text-gray-600">
//                       {item.currency} {item.price} each
//                     </p>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     <button
//                       type="button"
//                       onClick={() => decreaseItem(item.menuId)}
//                       className="h-9 w-9 rounded-full border text-lg"
//                     >
//                       −
//                     </button>

//                     <span>{item.quantity}</span>

//                     <button
//                       type="button"
//                       onClick={() =>
//                         addItem({ ...item, _id: item.menuId })
//                       }
//                       className="h-9 w-9 rounded-full bg-[#2b1a12] text-lg text-white"
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <p className="mt-6 text-right text-xl font-bold">
//               Estimated total: {currency} {estimatedTotal}
//             </p>

//             <a
//               href={`/menu?table=${tableFromUrl}`}
//               className="mt-6 inline-block text-[#bd8550] underline"
//             >
//               Add more items
//             </a>

//             <button
//               type="button"
//               onClick={placeOrder}
//               disabled={submitting}
//               className="mt-5 block w-full rounded-lg bg-[#2b1a12] px-5 py-3 font-semibold text-white disabled:opacity-50"
//             >
//               {submitting ? "Creating order..." : "Proceed to Payment"}
//             </button>
//           </>
//         )}
//       </main>
//     </div>
//   );
// }



























import { useState } from "react";
import Navbar from "../components/Navbar";
import config from "../config";
import toast from "react-hot-toast";
import { useCartStore } from "../store/useCartStore";

export default function Cart() {
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const tableFromUrl = new URLSearchParams(
    window.location.search
  ).get("table");

  const validTable = /^(0[1-9]|10)$/.test(tableFromUrl ?? "");

  const cartTable = useCartStore((state) => state.tableNumber);
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const belongsToThisTable =
    validTable && cartTable === tableFromUrl;

  const visibleItems = belongsToThisTable ? items : [];

  const estimatedTotal = visibleItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const currency = visibleItems[0]?.currency ?? "INR";

  // Place a new order or add items to the existing table order
  async function placeOrder() {
    if (
      !belongsToThisTable ||
      visibleItems.length === 0 ||
      submitting
    ) {
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(
        `${config.API_BASE_URL}/order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            table_number: tableFromUrl,
            items: visibleItems.map((item) => ({
              menuId: item.menuId,
              quantity: item.quantity,
            })),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Could not place order"
        );
      }

      setPlacedOrder(result.data);
      clearCart();

      toast.success(
        result.isExistingOrder
          ? "Additional items added to your order!"
          : "Your order has been placed!"
      );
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

        {/* ORDER SUCCESS */}
        {placedOrder ? (
          <div className="mt-6 rounded-2xl bg-white p-6 text-center shadow">
            <div className="text-5xl text-green-600">✓</div>

            <h2 className="mt-3 text-2xl font-bold text-green-700">
              Order Placed Successfully!
            </h2>

            <p className="mt-4">
              Table {placedOrder.table_number}
            </p>

            <p className="mt-2 text-lg font-bold text-[#2b1a12]">
              Order Number: #{placedOrder.orderCode}
            </p>

            <p className="mt-2 font-semibold">
              Current Bill: {placedOrder.currency}{" "}
              {placedOrder.total}
            </p>

            <p className="mt-4 text-sm text-gray-600">
              Your order has been sent to the kitchen.
              You can order more items using the same table.
              Please pay your bill at the counter after your meal.
            </p>

            <a
              href={`/menu?table=${tableFromUrl}`}
              className="mt-6 inline-block rounded-lg bg-[#2b1a12] px-6 py-3 font-semibold text-white"
            >
              Order More Items
            </a>
          </div>
        ) : !validTable ? (
          <p className="mt-6 text-red-600">
            Scan the QR code on your table to start an order.
          </p>
        ) : !belongsToThisTable ? (
          <p className="mt-6 text-red-600">
            This cart belongs to another table. Scan this
            table's QR code again.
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
            <p className="mt-2 font-semibold">
              Table {tableFromUrl}
            </p>

            <div className="mt-6 space-y-3">
              {visibleItems.map((item) => (
                <div
                  key={item.menuId}
                  className="flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow"
                >
                  <div>
                    <h2 className="font-semibold">
                      {item.name}
                    </h2>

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
                      onClick={() =>
                        addItem({
                          ...item,
                          _id: item.menuId,
                        })
                      }
                      className="h-9 w-9 rounded-full bg-[#2b1a12] text-lg text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-right text-xl font-bold">
              Estimated Total: {currency}{" "}
              {estimatedTotal.toLocaleString("en-IN")}
            </p>

            <a
              href={`/menu?table=${tableFromUrl}`}
              className="mt-6 inline-block text-[#bd8550] underline"
            >
              Add More Items
            </a>

            <button
              type="button"
              onClick={placeOrder}
              disabled={submitting}
              className="mt-5 block w-full rounded-lg bg-[#2b1a12] px-5 py-3 font-semibold text-white disabled:opacity-50"
            >
              {submitting ? "Placing Order..." : "Place Order"}
            </button>
          </>
        )}
      </main>
    </div>
  );
}
