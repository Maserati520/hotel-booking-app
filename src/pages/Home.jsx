import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import properties from "../data/properties.json";
import { useSearch } from "../context/SearchContext";

export default function Home() {
  const navigate = useNavigate();
  const {
    destination: ctxDestination,
    checkIn: ctxCheckIn,
    checkOut: ctxCheckOut,
    guests: ctxGuests,
    favorites,
    toggleFavorite,
    updateSearch,
  } = useSearch();

  // Local state for the search bar, initialized from context
  const [destination, setDestination] = useState(ctxDestination);
  const [checkIn, setCheckIn] = useState(ctxCheckIn);
  const [checkOut, setCheckOut] = useState(ctxCheckOut);
  const [guests, setGuests] = useState(ctxGuests);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowGuestDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGuestChange = (type, operation) => {
    setGuests((prev) => {
      const value = prev[type];
      let newValue = operation === "inc" ? value + 1 : value - 1;

      // Restrict minimum values
      if (type === "adults" && newValue < 1) newValue = 1;
      if (type === "children" && newValue < 0) newValue = 0;
      if (type === "rooms" && newValue < 1) newValue = 1;

      return {
        ...prev,
        [type]: newValue,
      };
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateSearch({ destination, checkIn, checkOut, guests });
    navigate(
      `/search?destination=${encodeURIComponent(
        destination
      )}&checkIn=${checkIn}&checkOut=${checkOut}&adults=${guests.adults}&children=${guests.children}&rooms=${guests.rooms}`
    );
  };

  const handleTypeSearch = (type) => {
    updateSearch({ destination: "", guests: { adults: 2, children: 0, rooms: 1 } });
    navigate(`/search?type=${type}`);
  };

  const handleDestinationSearch = (cityName) => {
    updateSearch({ destination: cityName });
    navigate(`/search?destination=${encodeURIComponent(cityName)}`);
  };

  const propertyTypes = [
    {
      name: "Hotels",
      type: "Hotel",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      count: properties.filter((p) => p.type === "Hotel").length,
    },
    {
      name: "Apartments",
      type: "Apartment",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      count: properties.filter((p) => p.type === "Apartment").length,
    },
    {
      name: "Resorts",
      type: "Resort",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
      count: properties.filter((p) => p.type === "Resort").length,
    },
    {
      name: "Villas",
      type: "Villa",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      count: properties.filter((p) => p.type === "Villa").length,
    },
  ];

  const destinations = [
    {
      name: "Kigali",
      properties: properties.filter((p) => p.location.includes("Kigali")).length,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
      desc: "Capital city & rich culture",
    },
    {
      name: "Musanze",
      properties: properties.filter((p) => p.location.includes("Musanze")).length,
      image: "https://images.unsplash.com/photo-1544124499-58912cbddaad?w=800",
      desc: "Gateway to gorilla trekking",
    },
    {
      name: "Rubavu",
      properties: properties.filter((p) => p.location.includes("Rubavu")).length,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
      desc: "Scenic views of Lake Kivu",
    },
  ];

  const getRatingLabel = (score) => {
    if (score >= 4.8) return "Exceptional";
    if (score >= 4.5) return "Superb";
    if (score >= 4.0) return "Very Good";
    return "Good";
  };

  return (
    <div className="font-sans min-h-screen bg-white flex flex-col justify-between">
      <div>
        <Navbar />

        {/* HERO SECTION */}
        <section className="bg-[#003580] text-white pt-12 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
              Find your next stay
            </h1>
            <p className="text-lg md:text-xl text-neutral-200 font-normal">
              Search deals on hotels, homes, and much more...
            </p>
          </div>
        </section>

        {/* CONTIGUOUS SEARCH BAR */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-[#febb02] p-1 rounded-[4px] shadow-lg flex flex-col lg:flex-row items-stretch gap-1 w-full"
          >
            {/* Destination Input Box */}
            <div className="flex-1 lg:flex-[1.5] bg-white rounded-[3px] flex items-center px-4 py-3.5 border-r border-neutral-100">
              <svg className="w-5 h-5 text-neutral-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <input
                type="text"
                placeholder="Where are you going?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full text-sm font-semibold text-neutral-800 placeholder-neutral-500 focus:outline-none bg-transparent"
                required
              />
            </div>

            {/* Check-In / Check-Out Date Box */}
            <div className="flex-1 bg-white rounded-[3px] flex items-center px-4 py-2 border-r border-neutral-100">
              <svg className="w-5 h-5 text-neutral-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div className="flex items-center gap-1.5 w-full text-xs font-semibold text-neutral-800">
                <div className="flex-1">
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-transparent focus:outline-none cursor-pointer text-xs md:text-sm font-semibold text-neutral-800"
                    required
                  />
                </div>
                <span className="text-neutral-400">—</span>
                <div className="flex-1">
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-transparent focus:outline-none cursor-pointer text-xs md:text-sm font-semibold text-neutral-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Guests Box */}
            <div className="flex-1 bg-white rounded-[3px] flex items-center px-4 py-3 border-r border-neutral-100 relative" ref={dropdownRef}>
              <div
                className="w-full cursor-pointer flex justify-between items-center"
                onClick={() => setShowGuestDropdown(!showGuestDropdown)}
              >
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-neutral-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-xs md:text-sm font-semibold text-neutral-800">
                    {guests.adults} adults · {guests.children} children · {guests.rooms} room
                  </span>
                </div>
                <svg className={`w-4 h-4 text-neutral-500 transition-transform ${showGuestDropdown ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* Guest Selector Panel */}
              {showGuestDropdown && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-[4px] shadow-2xl border border-neutral-200 p-4 z-30 text-neutral-800">
                  {/* Adults */}
                  <div className="flex items-center justify-between py-2 border-b border-neutral-100">
                    <div>
                      <p className="text-sm font-bold">Adults</p>
                      <p className="text-xs text-neutral-400">Ages 18 or above</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleGuestChange("adults", "dec")}
                        disabled={guests.adults <= 1}
                        className="w-9 h-9 border border-[#0071c2] text-[#0071c2] rounded flex items-center justify-center font-bold text-lg hover:bg-neutral-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                      >
                        –
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{guests.adults}</span>
                      <button
                        type="button"
                        onClick={() => handleGuestChange("adults", "inc")}
                        className="w-9 h-9 border border-[#0071c2] text-[#0071c2] rounded flex items-center justify-center font-bold text-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between py-2 border-b border-neutral-100">
                    <div>
                      <p className="text-sm font-bold">Children</p>
                      <p className="text-xs text-neutral-400">Ages 0 to 17</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleGuestChange("children", "dec")}
                        disabled={guests.children <= 0}
                        className="w-9 h-9 border border-[#0071c2] text-[#0071c2] rounded flex items-center justify-center font-bold text-lg hover:bg-neutral-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                      >
                        –
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{guests.children}</span>
                      <button
                        type="button"
                        onClick={() => handleGuestChange("children", "inc")}
                        className="w-9 h-9 border border-[#0071c2] text-[#0071c2] rounded flex items-center justify-center font-bold text-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Rooms */}
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-bold">Rooms</p>
                      <p className="text-xs text-neutral-400">Rooms requested</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleGuestChange("rooms", "dec")}
                        disabled={guests.rooms <= 1}
                        className="w-9 h-9 border border-[#0071c2] text-[#0071c2] rounded flex items-center justify-center font-bold text-lg hover:bg-neutral-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                      >
                        –
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{guests.rooms}</span>
                      <button
                        type="button"
                        onClick={() => handleGuestChange("rooms", "inc")}
                        className="w-9 h-9 border border-[#0071c2] text-[#0071c2] rounded flex items-center justify-center font-bold text-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-[#0071c2] hover:bg-[#005f9e] text-white text-base font-bold py-3.5 px-8 rounded-[3px] transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>
        </section>

        {/* MAIN CONTAINER */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-14">
          
          {/* WHY STAYEASY */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-neutral-800">Why StayEasy?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#f5f5f5] p-5 rounded-lg border border-neutral-100 flex items-start gap-4">
                <span className="text-3xl p-2.5 bg-white rounded-full shadow-sm leading-none flex items-center justify-center">💳</span>
                <div>
                  <h4 className="font-bold text-neutral-800 text-sm mb-1">Book now, pay at the property</h4>
                  <p className="text-xs text-neutral-500 font-normal">FREE cancellation on most rooms</p>
                </div>
              </div>

              <div className="bg-[#f5f5f5] p-5 rounded-lg border border-neutral-100 flex items-start gap-4">
                <span className="text-3xl p-2.5 bg-white rounded-full shadow-sm leading-none flex items-center justify-center">💬</span>
                <div>
                  <h4 className="font-bold text-neutral-800 text-sm mb-1">300M+ reviews from travelers</h4>
                  <p className="text-xs text-neutral-500 font-normal">Get trusted information from guests like you</p>
                </div>
              </div>

              <div className="bg-[#f5f5f5] p-5 rounded-lg border border-neutral-100 flex items-start gap-4">
                <span className="text-3xl p-2.5 bg-white rounded-full shadow-sm leading-none flex items-center justify-center">🌍</span>
                <div>
                  <h4 className="font-bold text-neutral-800 text-sm mb-1">2+ million properties worldwide</h4>
                  <p className="text-xs text-neutral-500 font-normal">Hotels, guest houses, apartments, and more...</p>
                </div>
              </div>

              <div className="bg-[#f5f5f5] p-5 rounded-lg border border-neutral-100 flex items-start gap-4">
                <span className="text-3xl p-2.5 bg-white rounded-full shadow-sm leading-none flex items-center justify-center">📞</span>
                <div>
                  <h4 className="font-bold text-neutral-800 text-sm mb-1">Trusted 24/7 customer service</h4>
                  <p className="text-xs text-neutral-500 font-normal">We're always here to help you, anytime</p>
                </div>
              </div>
            </div>
          </section>

          {/* OFFERS SECTION */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-neutral-800">Offers</h2>
            <p className="text-neutral-500 text-sm -mt-2 font-normal">Promotions, deals, and special offers for you</p>
            
            <div className="bg-white rounded-lg overflow-hidden border border-neutral-200 shadow-sm grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,1fr)_24rem] hover:shadow-md transition-shadow">
              <div className="p-8 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-semibold text-neutral-500 block mb-1">Escape for less with our Getaway Deals</span>
                  <h3 className="text-2xl font-extrabold text-neutral-800 mb-2">No catch. Just getaways.</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed font-normal">
                    Save 15% or more at participating properties – just book and stay before July 30, 2026.
                  </p>
                </div>
                <button
                  onClick={() => handleDestinationSearch("Musanze")}
                  className="bg-[#0071c2] hover:bg-[#005f9e] text-white font-bold text-sm px-5 py-3 rounded-[3px] transition-colors cursor-pointer self-start"
                >
                  Save with a Getaway Deal
                </button>
              </div>
              
              <div className="relative min-h-[190px] md:min-h-[220px] md:h-full">
                <img
                  src="https://images.unsplash.com/photo-1544124499-58912cbddaad?w=600"
                  alt="Beach gateway deal promotion"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* BROWSE BY PROPERTY TYPE */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-neutral-800">Browse by property type</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {propertyTypes.map((item) => (
                <div
                  key={item.name}
                  onClick={() => handleTypeSearch(item.type)}
                  className="cursor-pointer hover:shadow-md transition-shadow rounded-lg overflow-hidden group border border-neutral-200 bg-white"
                >
                  <div className="h-40 md:h-48 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-bold text-neutral-800 group-hover:text-[#0071c2] transition-colors text-base">
                      {item.name}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-0.5 font-normal">
                      {item.count} properties
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* HOMES GUESTS LOVE */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-neutral-800">Homes guests love</h2>
              <Link to="/search" className="text-sm font-bold text-[#0071c2] hover:underline">
                Discover homes
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {properties.slice(0, 4).map((property) => {
                const isFavorite = favorites.includes(property.id);
                return (
                  <div
                    key={property.id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between border border-neutral-100"
                  >
                    {/* Favorite Heart Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(property.id);
                      }}
                      className="absolute top-3 right-3 bg-white hover:bg-neutral-100 text-red-500 w-8 h-8 rounded-full shadow flex items-center justify-center text-lg z-10 transition-transform active:scale-90 cursor-pointer border border-neutral-100"
                    >
                      {isFavorite ? "❤️" : "🤍"}
                    </button>

                    <div
                      onClick={() => navigate(`/property/${property.id}`)}
                      className="cursor-pointer group"
                    >
                      {/* Image */}
                      <div className="h-48 overflow-hidden relative">
                        <img
                          src={property.images[0] || property.image}
                          alt={property.name}
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-4 flex-1">
                        <h3 className="font-bold text-neutral-800 text-sm md:text-base line-clamp-1 group-hover:text-[#0071c2] transition-colors mb-0.5">
                          {property.name}
                        </h3>
                        <p className="text-xs text-neutral-400 font-medium mb-3">
                          📍 {property.location}
                        </p>

                        {/* Rating Badge */}
                        <div className="flex items-center gap-2 mb-4">
                          <span className="bg-[#003580] text-white text-xs font-bold w-7 h-7 rounded-[4px] flex items-center justify-center flex-shrink-0">
                            {property.rating.toFixed(1)}
                          </span>
                          <div>
                            <span className="text-xs font-extrabold text-neutral-800 block leading-tight">
                              {getRatingLabel(property.rating)}
                            </span>
                            <span className="text-[10px] text-neutral-400 block font-normal leading-none mt-0.5">
                              {property.reviews} reviews
                            </span>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="text-neutral-500 text-xs font-medium border-t border-neutral-100 pt-3 flex items-center justify-between">
                          <span>Starting from</span>
                          <span className="text-sm font-bold text-[#003580]">
                            US${property.pricePerNight}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* TRAVEL MORE, SPEND LESS (GENIUS BLUE LOGO PROMO CARD) */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-neutral-800">Travel more, spend less</h2>
            <div className="bg-white border border-neutral-200 rounded-lg p-6 flex flex-row items-center justify-between gap-6 hover:shadow-sm transition-shadow">
              <div className="space-y-3 flex-1">
                <h3 className="text-lg font-bold text-neutral-800">
                  Sign in, save money
                </h3>
                <p className="text-xs text-neutral-500 font-normal max-w-xl leading-relaxed">
                  Save 10% or more at participating properties – just look for the blue Genius label
                </p>
                <div className="flex items-center gap-4 pt-1">
                  <Link
                    to="/login"
                    className="bg-[#0071c2] hover:bg-[#005f9e] text-white text-xs font-bold px-4 py-2 rounded-[3px] transition-colors"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/signup"
                    className="text-[#0071c2] hover:underline text-xs font-bold"
                  >
                    Register
                  </Link>
                </div>
              </div>
              
              {/* Illustrated Genius Gift box SVG */}
              <div className="flex-shrink-0 hidden sm:block">
                <svg className="w-28 h-28" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Confetti */}
                  <circle cx="15" cy="45" r="2" fill="#ffb700" />
                  <circle cx="105" cy="55" r="2.5" fill="#34A853" />
                  <circle cx="95" cy="95" r="2" fill="#ea4335" />
                  <circle cx="98" cy="25" r="1.5" fill="#4285f4" />
                  <path d="M10 90 L13 93 L10 96 L7 93 Z" fill="#ffb700" />
                  <path d="M110 80 L112 82 L110 84 L108 82 Z" fill="#ea4335" />
                  <path d="M15 15 C10 12, 12 5, 20 10" stroke="#4285f4" strokeWidth="1.5" fill="none" />
                  <path d="M102 40 C98 38, 99 32, 105 35" stroke="#34A853" strokeWidth="1.5" fill="none" />
                  
                  {/* Outer Blue Gift Box */}
                  <rect x="25" y="45" width="54" height="50" rx="4" fill="#0071c2" />
                  {/* Lid */}
                  <rect x="21" y="38" width="62" height="10" rx="1.5" fill="#005f9e" />
                  {/* Golden Ribbon Bands */}
                  <rect x="49" y="38" width="6" height="57" fill="#febb02" />
                  <rect x="25" y="66" width="54" height="6" fill="#febb02" />
                  
                  {/* Bow loop drawing */}
                  <path d="M42 38 C32 18, 52 18, 52 38 C52 18, 72 18, 62 38" stroke="#febb02" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                  <circle cx="52" cy="38" r="4" fill="#febb02" />
                  
                  {/* Genius label inside white block */}
                  <rect x="33" y="60" width="38" height="16" rx="2" fill="white" />
                  <text x="52" y="71" fill="#0071c2" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                    Genius
                  </text>
                </svg>
              </div>
            </div>
          </section>

          {/* POPULAR WITH TRAVELERS FROM RWANDA */}
          <section className="space-y-6 pb-6">
            <h2 className="text-2xl font-bold text-neutral-800">Popular with travelers from Rwanda</h2>
            
            {/* Outline Pills Tabs */}
            <div className="flex items-center gap-4 border-b border-neutral-100 pb-3 overflow-x-auto scrollbar-none">
              <button className="border border-[#0071c2] text-[#0071c2] bg-[#f0f6fa] px-4 py-2 rounded-full font-semibold text-xs whitespace-nowrap cursor-pointer">
                Domestic cities
              </button>
              <button className="text-neutral-600 hover:bg-neutral-100 px-4 py-2 rounded-full font-medium text-xs whitespace-nowrap cursor-pointer">
                International cities
              </button>
              <button className="text-neutral-600 hover:bg-neutral-100 px-4 py-2 rounded-full font-medium text-xs whitespace-nowrap cursor-pointer">
                Countries
              </button>
            </div>

            {/* Kigali Hotels Link */}
            <div className="text-xs text-neutral-600">
              <a href="#" className="hover:text-primary hover:underline">Kigali hotels</a>
            </div>

            {/* Middle dot-separated directory links list */}
            <div className="text-[11px] text-neutral-500 leading-relaxed font-normal space-y-2.5">
              <div className="flex flex-wrap gap-x-2.5 gap-y-1.5 items-center">
                {["Countries", "Regions", "Cities", "Districts", "Airports", "Hotels", "Places of interest", "Vacation Homes", "Apartments", "Resorts", "Villas", "Hostels", "B&Bs", "Guest Houses", "Unique places to stay", "All destinations"].map((link, idx) => (
                  <span key={idx} className="flex items-center gap-2.5">
                    <a href="#" className="hover:text-primary hover:underline">{link}</a>
                    {idx < 15 && <span className="text-neutral-300 select-none">·</span>}
                  </span>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-x-2.5 gap-y-1.5 items-center">
                {["All flight destinations", "All car rental locations", "All vacation destinations", "Guides", "Discover", "Discover monthly stays"].map((link, idx) => (
                  <span key={idx} className="flex items-center gap-2.5">
                    <a href="#" className="hover:text-primary hover:underline">{link}</a>
                    {idx < 5 && <span className="text-neutral-300 select-none">·</span>}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}
