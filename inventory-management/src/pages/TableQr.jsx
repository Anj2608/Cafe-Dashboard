import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";

const tables = Array.from({ length: 10 }, (_, index) =>
  String(index + 1).padStart(2, "0"),
);

const WEBSITE_URL = window.location.origin;

export default function TableQr() {
  return (
    <>
      <div className="min-h-screen bg-[#f7f1e8]">
        <Navbar />

        {/* Hero */}
        <section className="relative flex h-[400px] items-center justify-center overflow-hidden px-6">
          <img
            src="/assets/cafe-bg.png"
            alt="cafe"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative text-center text-white"
          >
            <h1 className="mt-3 font-serif text-5xl font-bold md:text-6xl">
              Choose any Table
            </h1>
          </motion.div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tables.map((tableNumber) => {
              const menuUrl = new URL("/menu", WEBSITE_URL);
              menuUrl.searchParams.set("table", tableNumber);

              return (
                <div
                  key={tableNumber}
                  className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow"
                >
                  <h2 className="font-serif text-2xl font-bold text-[#2b1a12]">Table {tableNumber}</h2>

                  <div className="my-5 rounded-lg border bg-white p-3">
                  <QRCodeSVG value={menuUrl.toString()} size={180} />
                </div>

                <p className="text-sm text-gray-600">
                  Scan to view the menu and order
                </p>

                 <a
                  href={menuUrl.toString()}
                  target="_self"
                  rel="noreferrer"
                  className="mt-4 text-sm font-semibold text-[#bd8550] underline"
                >
                  {/* Test Table {tableNumber} link */}
                  Select
                </a>


                </div>



              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
