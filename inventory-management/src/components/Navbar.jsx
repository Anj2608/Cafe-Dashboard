import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header
        className={`top-0 left-0 right-0 z-20 ${isDashboard ? "relative bg-black" : "absolute bg-transparent"}`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full border border-[#c8945b] flex items-center justify-center">
              ☕
            </div>

            <div>
              <h1 className="text-xl md:text-2xl font-serif font-bold text-white tracking-wide">
                BREW HAVEN
              </h1>

              <p className="text-[10px] tracking-[0.3em] text-[#c8945b]">
                COFFEE & MORE
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-white">
            <Link to="/" className="border-b-2 border-[#c8945b] pb-2">
              HOME
            </Link>

            <Link to="/menu" className="hover:text-[#c8945b] transition">
              MENU
            </Link>

            <a href="#about" className="hover:text-[#c8945b] transition">
              ABOUT US
            </a>

            <a href="#gallery" className="hover:text-[#c8945b] transition">
              GALLERY
            </a>

            <a href="#contact" className="hover:text-[#c8945b] transition">
              CONTACT
            </a>
          </div>

          {/* Order button */}
          <Link to="/tables">
          <button className="hidden sm:block bg-[#c8945b] hover:bg-[#b47d49] text-white px-7 py-3 rounded-full text-sm font-semibold transition">
            Table QR
          </button>
          </Link>

          <Link to="/dashboard">
            <button className="hidden sm:block bg-[#c8945b] hover:bg-[#b47d49] text-white px-7 py-3 rounded-full text-sm font-semibold transition">
              Dashboard
            </button>
          </Link>
        </nav>
      </header>
    </>
  );
}
