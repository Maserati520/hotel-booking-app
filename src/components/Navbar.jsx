import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useSearch } from "../context/SearchContext";

export default function Navbar() {
  const { favorites } = useSearch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#003580] text-white font-sans w-full border-b-[1px] border-[#00224f]">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight hover:opacity-95 transition-opacity">
          <span>StayEasy</span>
        </Link>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-5 text-sm font-semibold">
          <button className="hover:bg-white/10 px-3 py-2 rounded transition-colors cursor-pointer flex items-center gap-1">
            <span>USD</span>
          </button>
          
          <button className="hover:bg-white/10 px-2.5 py-2 rounded transition-colors cursor-pointer" title="Language">
            <span className="text-lg">🇺🇸</span>
          </button>

          <button className="hover:bg-white/10 px-2.5 py-2 rounded transition-colors cursor-pointer" title="Help & Customer Service">
            <svg className="w-5 h-5 text-white stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
            </svg>
          </button>
          
          <Link to="/search" className="hover:bg-white/10 px-3 py-2 rounded transition-colors relative flex items-center gap-1.5">
            <span>❤️ Favorites</span>
            {favorites.length > 0 && (
              <span className="bg-accent text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                {favorites.length}
              </span>
            )}
          </Link>

          <span className="hover:bg-white/10 px-3 py-2 rounded transition-colors cursor-pointer">
            List your property
          </span>

          <div className="flex items-center gap-2.5">
            <Link
              to="/signup"
              className="bg-white hover:bg-neutral-50 text-[#003580] px-4 py-2 rounded-[4px] font-semibold transition-colors text-sm"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="bg-white hover:bg-neutral-50 text-[#003580] px-4 py-2 rounded-[4px] font-semibold transition-colors text-sm"
            >
              Sign in
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger button */}
        <div className="md:hidden flex items-center gap-4">
          <Link to="/search" className="relative p-1">
            <span>❤️</span>
            {favorites.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs font-bold px-1.5 py-0.5 rounded-full scale-75">
                {favorites.length}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:text-accent focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg
              className="h-6 w-6 fill-none stroke-current stroke-2"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#00224f] bg-[#003580] px-4 pt-2 pb-4 space-y-3">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
            <span className="flex items-center gap-1">🇺🇸 USD</span>
            <span className="cursor-pointer hover:underline">List your property</span>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              to="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-white text-[#003580] hover:bg-neutral-100 py-2.5 rounded font-semibold text-sm block"
            >
              Register
            </Link>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-white text-[#003580] hover:bg-neutral-100 py-2.5 rounded font-semibold text-sm block"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}

      {/* Navigation tabs */}
      <div className="bg-[#003580] pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 py-1 min-w-max">
            {/* Stays Tab */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-4 py-2.5 text-sm rounded-full font-medium transition-all border ${
                  isActive
                    ? "bg-white/10 border-white text-white"
                    : "border-transparent text-white/90 hover:bg-white/5"
                }`
              }
            >
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Stays</span>
            </NavLink>

            {/* Flights Tab */}
            <button className="flex items-center gap-2.5 px-4 py-2.5 text-sm rounded-full font-medium text-white/90 border border-transparent hover:bg-white/5 transition-all cursor-pointer">
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <span>Flights</span>
            </button>

            {/* Car Rentals */}
            <button className="flex items-center gap-2.5 px-4 py-2.5 text-sm rounded-full font-medium text-white/90 border border-transparent hover:bg-white/5 transition-all cursor-pointer">
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zM12 9H4v8h16V9h-8z" />
              </svg>
              <span>Car rentals</span>
            </button>

            {/* Attractions */}
            <button className="flex items-center gap-2.5 px-4 py-2.5 text-sm rounded-full font-medium text-white/90 border border-transparent hover:bg-white/5 transition-all cursor-pointer">
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Attractions</span>
            </button>

            {/* Airport taxis */}
            <button className="flex items-center gap-2.5 px-4 py-2.5 text-sm rounded-full font-medium text-white/90 border border-transparent hover:bg-white/5 transition-all cursor-pointer">
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Airport taxis</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}