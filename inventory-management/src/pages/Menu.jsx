import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import config from "../config";
import { useCartStore } from "../store/useCartStore";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  const tableFromUrl = new URLSearchParams(window.location.search).get("table");
  const validTable = /^(0[1-9]|10)$/.test(tableFromUrl ?? "");

  const cartTable = useCartStore((state) => state.tableNumber);
const cartItems = useCartStore((state) => state.items);
const setTable = useCartStore((state) => state.setTable);
const addItem = useCartStore((state) => state.addItem);
const decreaseItem = useCartStore((state) => state.decreaseItem);

useEffect(() => {
  if (validTable) {
    setTable(tableFromUrl);
  }
}, [validTable, tableFromUrl, setTable]);

const selectedCount =
  validTable && cartTable === tableFromUrl
    ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/menu`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch menu");
        }

        setMenu(data.data);
      } catch (err) {
        setError(err.message);
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const categories = [
    "All",
    ...new Set(menu.map((item) => item.category).filter(Boolean)),
  ];

  const visibleMenu =
    activeCategory === "All"
      ? menu
      : menu.filter((item) => item.category === activeCategory);

  const serverUrl = new URL(config.API_BASE_URL).origin;

  return (
    <div className="min-h-screen bg-[#f7f1e8]">
      <Navbar />

      {/* Hero */}
      <section className="relative flex h-[400px] items-center justify-center overflow-hidden px-6">
        <img
          src="/assets/cafe-bg.png"
          alt="Cafe"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white"
        >
          <p className="font-serif text-2xl italic text-[#d09a61]">
            Freshly Prepared
          </p>

          <h1 className="mt-3 font-serif text-5xl font-bold md:text-6xl">
            Our Menu
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-gray-200">
            Discover our freshly brewed coffee, delicious food and handcrafted
            treats.
          </p>
        </motion.div>
      </section>

      {/* Menu */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="font-serif text-2xl italic text-[#bd8550]">
            Taste Something Special
          </p>

          <h2 className="font-serif text-4xl font-bold text-[#2b1a12] md:text-5xl">
            Explore Our Menu
          </h2>
        </motion.div>



{validTable && (
  <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
    <p className="font-semibold text-[#2b1a12]">
      Ordering for Table {tableFromUrl}
    </p>

    <a
      href={`/cart?table=${tableFromUrl}`}
      className="rounded-full bg-[#2b1a12] px-5 py-2 text-white"
    >
      View Cart ({selectedCount})
    </a>
  </div>
)}


        {/* Categories */}
        {!loading && !error && menu.length > 0 && (
          <div className="mb-14 flex flex-wrap justify-center gap-3 sm:gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-full border border-[#c8945b] px-5 py-2 transition sm:px-6 sm:py-3 ${
                  category === activeCategory
                    ? "bg-[#c8945b] text-white"
                    : "text-[#2b1a12] hover:bg-[#c8945b] hover:text-white"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        )}

        {/* Menu cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <p className="col-span-full text-center text-gray-600">
              Loading menu...
            </p>
          ) : error ? (
            <p className="col-span-full text-center text-red-600">{error}</p>
          ) : visibleMenu.length === 0 ? (
            <p className="col-span-full text-center text-gray-600">
              No menu to show
            </p>
          ) : (
            visibleMenu.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -10 }}
                className="overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-300 hover:shadow-2xl"
              >
                <div className="relative h-56 overflow-hidden">
                  {item.image ? (
                    <motion.img
                      src={`${serverUrl}${item.image}`}
                      alt={item.name}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5 }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gray-100 text-gray-500">
                      No image
                    </div>
                  )}

                  <span className="absolute right-4 top-4 rounded-full bg-[#2b1a12] px-4 py-2 text-sm text-white">
                    {item.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-bold text-[#2b1a12]">
                      {item.name}
                    </h3>

                    <span className="shrink-0 text-lg font-bold text-[#c8945b]">
                      {item.currency} {item.price}
                    </span>
                  </div>

                  <p className="mt-3 leading-6 text-gray-600">
                    {item.description}
                  </p>

                  {/* <button
                    type="button"
                    className="mt-5 font-semibold text-[#bd8550] transition hover:text-[#2b1a12]"
                  >
                    Add to Order →
                  </button> */}


                  {validTable && (
  <div className="mt-5 flex items-center gap-3">
    <button
      type="button"
      onClick={() => decreaseItem(item._id)}
      disabled={
        cartTable !== tableFromUrl ||
        !cartItems.some((cartItem) => cartItem.menuId === item._id)
      }
      aria-label={`Decrease ${item.name}`}
      className="h-10 w-10 rounded-full border text-xl disabled:opacity-40"
    >
      −
    </button>

    <span className="w-6 text-center font-semibold">
      {cartTable === tableFromUrl
        ? cartItems.find((cartItem) => cartItem.menuId === item._id)
            ?.quantity ?? 0
        : 0}
    </span>

    <button
      type="button"
      onClick={() => {
        setTable(tableFromUrl);
        addItem(item);
      }}
      aria-label={`Increase ${item.name}`}
      className="h-10 w-10 rounded-full bg-[#2b1a12] text-xl text-white"
    >
      +
    </button>
  </div>
)}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2b1a12] px-6 py-20 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-serif text-2xl italic text-[#c8945b]">Hungry?</p>

          <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Your Table Is Waiting
          </h2>

          <p className="mt-5 text-gray-300">
            Come in, relax and enjoy your favorite coffee.
          </p>

          <button
            type="button"
            className="mt-8 rounded-full bg-[#c8945b] px-8 py-4 font-semibold transition hover:bg-[#b47d49]"
          >
            BOOK A TABLE
          </button>
        </motion.div>
      </section>
    </div>
  );
}
