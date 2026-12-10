import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Feature from "../components/Feature";
import MenuItem from "../components/MenuItem";

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-[#f7f1e8] text-[#2b1a12]">
        {/* ================= HEADER ================= */}
        <Navbar />

        {/* ================= HERO ================= */}
        <section
          id="home"
          className="relative min-h-[720px] flex items-center bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(20,10,5,0.92) 0%, rgba(20,10,5,0.65) 45%, rgba(20,10,5,0.25) 100%), url('/assets/cafe-bg.png')",
          }}
        >
          <div className="max-w-7xl mx-auto w-full px-6 lg:px-10 pt-24">
            <div className="max-w-xl text-white">
              <p className="text-[#d09a61] text-3xl font-serif italic mb-3">
                Welcome to
              </p>

              <h2 className="text-6xl md:text-7xl font-serif font-bold leading-[0.95]">
                Brew Haven
                <br />
                Cafe
                <span className="text-[#c8945b] ml-3">☕</span>
              </h2>

              <p className="mt-8 text-gray-200 text-lg leading-8 max-w-lg">
                A cozy place to enjoy freshly brewed coffee, delicious food and
                great vibes. Take a break, you deserve it.
              </p>

              <div className="flex flex-wrap gap-5 mt-9">
                <button className="bg-[#c8945b] hover:bg-[#b47d49] px-8 py-4 rounded-full font-semibold transition">
                  EXPLORE MENU
                </button>

                <button className="border-2 border-[#c8945b] hover:bg-[#c8945b] px-8 py-4 rounded-full font-semibold transition">
                  BOOK A TABLE
                </button>
              </div>
            </div>
          </div>

          {/* Bottom curve */}
          <div className="absolute bottom-[-1px] left-0 right-0 h-12 bg-[#f7f1e8] rounded-t-[50%]" />
        </section>

        {/* ================= WHY CHOOSE US ================= */}
        <section id="about" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[#bd8550] text-2xl font-serif italic">
                Why Choose Us
              </p>

              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">
                More Than Just Coffee
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {/* Card 1 */}
              <Feature
                icon="☕"
                title="Quality Coffee"
                description="We serve premium quality coffee made from the finest beans."
              />

              {/* Card 2 */}
              <Feature
                icon="🍽️"
                title="Delicious Food"
                description="A variety of delicious snacks and meals made fresh every day."
              />

              {/* Card 3 */}
              <Feature
                icon="🛋️"
                title="Cozy Ambience"
                description="Warm, friendly and relaxing ambience perfect for work or hangout."
              />

              {/* Card 4 */}
              <Feature
                icon="♡"
                title="Great Vibes"
                description="Good music, great people and positive energy all day long."
              />
            </div>
          </div>
        </section>

        {/* ================= MENU PREVIEW ================= */}
        <section id="menu" className="bg-[#2b1a12] py-20 px-6 text-white">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-[#c8945b] text-2xl font-serif italic">
              Our Favorites
            </p>

            <h2 className="text-4xl font-serif font-bold mt-2">
              What We're Brewing
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <MenuItem
                name="Classic Cappuccino"
                price="₹180"
                description="Rich espresso with creamy steamed milk."
              />

              <MenuItem
                name="Caramel Latte"
                price="₹220"
                description="Smooth latte with delicious caramel flavor."
              />

              <MenuItem
                name="Chocolate Brownie"
                price="₹150"
                description="Freshly baked chocolate brownie."
              />
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <Footer />
      </div>
    </>
  );
}
