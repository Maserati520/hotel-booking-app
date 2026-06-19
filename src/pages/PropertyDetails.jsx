import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import properties from "../data/properties.json";
import { useSearch } from "../context/SearchContext";

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { checkIn, checkOut, guests, favorites, toggleFavorite } = useSearch();

  const property = properties.find((p) => p.id === id);

  // If property not found, redirect or show error
  if (!property) {
    return (
      <div className="font-sans min-h-screen bg-neutral-50 flex flex-col justify-between">
        <div>
          <Navbar />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h2 className="text-2xl font-bold text-neutral-800 mb-4">Property not found</h2>
            <Link to="/search" className="bg-accent-blue hover:bg-accent-hover text-white px-6 py-2.5 rounded font-bold text-sm">
              Back to Search
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Calculate days between checkIn and checkOut
  const getDaysDiff = (start, end) => {
    if (!start || !end) return 1;
    const sDate = new Date(start);
    const eDate = new Date(end);
    const diffTime = Math.abs(eDate - sDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const nights = getDaysDiff(checkIn, checkOut);

  // Image lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Room reservation state
  const [selectedRooms, setSelectedRooms] = useState({});
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Guest details form state
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const isFavorite = favorites.includes(property.id);

  // Initialize room quantities to 0
  useEffect(() => {
    const initial = {};
    property.roomTypes.forEach((room) => {
      initial[room.name] = 0;
    });
    setSelectedRooms(initial);
  }, [property]);

  const handleRoomQtyChange = (roomName, qty) => {
    setSelectedRooms((prev) => ({
      ...prev,
      [roomName]: parseInt(qty, 10),
    }));
  };

  const openLightbox = (index) => {
    setActiveImgIndex(index);
    setLightboxOpen(true);
  };

  const handleLightboxNav = (direction) => {
    const totalImgs = property.images.length;
    if (direction === "next") {
      setActiveImgIndex((prev) => (prev + 1) % totalImgs);
    } else {
      setActiveImgIndex((prev) => (prev - 1 + totalImgs) % totalImgs);
    }
  };

  const totalRoomsSelected = Object.values(selectedRooms).reduce((a, b) => a + b, 0);

  const calculateTotalPrice = () => {
    let sum = 0;
    property.roomTypes.forEach((room) => {
      const qty = selectedRooms[room.name] || 0;
      sum += qty * room.price * nights;
    });
    return sum;
  };

  const handleReserveSubmit = (e) => {
    e.preventDefault();
    if (totalRoomsSelected === 0) {
      alert("Please select at least 1 room to reserve.");
      return;
    }
    setShowBookingModal(true);
  };

  const confirmCheckout = (e) => {
    e.preventDefault();
    if (!guestName || !guestEmail) {
      alert("Please fill in your name and email.");
      return;
    }
    setBookingConfirmed(true);
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    setBookingConfirmed(false);
    setGuestName("");
    setGuestEmail("");
    setSpecialRequests("");
    // Reset rooms select
    const reset = {};
    property.roomTypes.forEach((room) => {
      reset[room.name] = 0;
    });
    setSelectedRooms(reset);
  };

  const getRatingLabel = (score) => {
    if (score >= 4.8) return "Exceptional";
    if (score >= 4.5) return "Superb";
    if (score >= 4.0) return "Very Good";
    return "Good";
  };

  // Mock Review Subscores
  const subscores = [
    { name: "Cleanliness", score: (property.rating * 2 + 0.1).toFixed(1) },
    { name: "Comfort", score: (property.rating * 2 - 0.2).toFixed(1) },
    { name: "Location", score: (property.rating * 2 + 0.2).toFixed(1) },
    { name: "Facilities", score: (property.rating * 2 - 0.1).toFixed(1) },
    { name: "Staff", score: (property.rating * 2).toFixed(1) },
    { name: "Value for money", score: (property.rating * 2 - 0.3).toFixed(1) },
  ];

  // Mock guest reviews data
  const dummyReviews = [
    {
      name: "Sarah Jenkins",
      country: "🇬🇧 United Kingdom",
      score: 9.6,
      date: "May 2026",
      text: "The staff went above and beyond to make our stay comfortable. The views from the terrace were absolutely breath-taking and room service was incredibly fast.",
    },
    {
      name: "Jean-Pierre N.",
      country: "🇫🇷 France",
      score: 8.8,
      date: "April 2026",
      text: "Very clean rooms with modern decoration. Location was central, making it easy to walk around the town. The breakfast buffet has a wide variety of fresh local fruits.",
    },
    {
      name: "David K.",
      country: "🇷🇼 Rwanda",
      score: 10.0,
      date: "March 2026",
      text: "Exceptional service! This was my third time staying here and they always treat me like family. Truly outstanding hospitality, highly recommended for business trips.",
    },
  ];

  return (
    <div className="font-sans min-h-screen bg-neutral-50 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* HEADER SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>›</span>
            <Link to="/search" className="hover:underline">Stays</Link>
            <span>›</span>
            <Link to={`/search?destination=${encodeURIComponent(property.location.split(",")[0])}`} className="hover:underline">
              {property.location.split(",")[0]}
            </Link>
            <span>›</span>
            <span className="text-neutral-700 font-medium line-clamp-1">{property.name}</span>
          </div>

          {/* Title and Ratings */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-neutral-200 pb-5">
            <div>
              <div className="flex items-center flex-wrap gap-2.5 mb-1.5">
                <span className="bg-primary-light text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {property.type}
                </span>
                
                {/* Star rating */}
                <div className="flex text-yellow-500 text-sm">
                  {Array.from({ length: Math.round(property.rating) }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-800">
                  {property.name}
                </h1>
                <button
                  onClick={() => toggleFavorite(property.id)}
                  className="bg-white hover:bg-neutral-100 text-red-500 w-10 h-10 rounded-full shadow flex items-center justify-center text-xl transition-transform active:scale-90 cursor-pointer"
                  title={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                  {isFavorite ? "❤️" : "🤍"}
                </button>
              </div>

              <p className="text-xs text-neutral-500 mt-2 font-medium flex items-center gap-1">
                📍 <span>{property.location}</span> · <span className="text-accent-blue font-bold cursor-pointer hover:underline">Excellent location – show map</span>
              </p>
            </div>

            {/* Score Summary */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <div className="text-right">
                <p className="text-sm font-extrabold text-neutral-800">{getRatingLabel(property.rating)}</p>
                <p className="text-[11px] text-neutral-400">{property.reviews} reviews</p>
              </div>
              <span className="bg-primary text-white text-lg font-bold w-12 h-12 rounded-lg flex items-center justify-center">
                {property.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </section>

        {/* IMAGE GALLERY GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-lg overflow-hidden h-72 md:h-[350px]">
            {/* Main large image */}
            <div
              className="md:col-span-2 h-full overflow-hidden cursor-pointer relative group"
              onClick={() => openLightbox(0)}
            >
              <img
                src={property.images[0]}
                alt="Property View 1"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
            </div>
            
            {/* Right smaller images grid */}
            <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-full">
              {property.images.slice(1, 5).map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="h-full overflow-hidden cursor-pointer relative group"
                  onClick={() => openLightbox(idx + 1)}
                >
                  <img
                    src={imgUrl}
                    alt={`Property View ${idx + 2}`}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  {idx === 3 && property.images.length > 5 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-base font-bold transition-all group-hover:bg-black/50">
                      +{property.images.length - 5} photos
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DETAILS & STICKY BOOKING HIGHLIGHTS COLUMN */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left description details */}
            <div className="w-full lg:w-2/3 space-y-6">
              <h2 className="text-xl font-bold text-neutral-800">Property Description</h2>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal whitespace-pre-line">
                {property.description}
                {"\n\n"}
                Located in a prime setting, this stay features top-tier services, modern interior finishes, and premium comfort configurations. The vicinity is popular for sightseeing and leisure activities, with easy transport access to municipal centers and airports.
              </p>

              {/* Amenities Grid */}
              <div className="border-t border-neutral-200 pt-6">
                <h3 className="text-lg font-bold text-neutral-800 mb-4">Most popular facilities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-xs text-emerald-800 font-semibold">
                  {property.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 p-2.5 rounded">
                      <svg className="w-4 h-4 text-emerald-600 stroke-current stroke-2 fill-none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Card */}
            <div className="w-full lg:w-1/3">
              <div className="sticky top-6 bg-white border border-neutral-200 rounded-lg p-5 shadow-sm space-y-5">
                <h3 className="font-bold text-neutral-800 text-lg border-b border-neutral-100 pb-3">
                  Property Highlights
                </h3>

                {/* Highlights list */}
                <div className="space-y-3.5 text-sm text-neutral-600">
                  <div className="flex items-start gap-2.5">
                    <span className="text-lg leading-none">📍</span>
                    <p className="font-normal text-xs">
                      Located in the highly-rated area in {property.location.split(",")[0]}, this property has an excellent location score of 9.7!
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-lg leading-none">🛌</span>
                    <p className="font-normal text-xs">
                      Top-rated beds: Extremely comfortable mattresses voted by recent guests.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-lg leading-none">🚗</span>
                    <p className="font-normal text-xs">
                      Free private parking is available directly at the accommodation site.
                    </p>
                  </div>
                </div>

                {/* Selected Booking Dates calculation */}
                <div className="bg-neutral-50 rounded p-4 space-y-2 border border-neutral-100 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Selected stay:</span>
                    <span className="font-bold text-neutral-800">{nights} night{nights > 1 ? "s" : ""}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Dates:</span>
                    <span className="font-bold text-neutral-800">{checkIn} to {checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Guests:</span>
                    <span className="font-bold text-neutral-800">{guests.adults} adults · {guests.children} children</span>
                  </div>
                </div>

                <a
                  href="#rooms-table"
                  className="block w-full text-center bg-accent-blue hover:bg-accent-hover text-white py-3 rounded font-bold text-sm transition-colors cursor-pointer"
                >
                  Reserve your room
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ROOM TYPES TABLE */}
        <section id="rooms-table" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-neutral-200 scroll-mt-6">
          <h2 className="text-xl font-bold text-neutral-800 mb-6">Availability & Room Types</h2>
          
          <form onSubmit={handleReserveSubmit}>
            <div className="overflow-x-auto border border-neutral-200 rounded-lg bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-primary text-white text-xs uppercase font-bold">
                    <th className="p-4 border-b border-neutral-200">Room Type</th>
                    <th className="p-4 border-b border-neutral-200 text-center">Capacity</th>
                    <th className="p-4 border-b border-neutral-200">Price (per night)</th>
                    <th className="p-4 border-b border-neutral-200">Total Price ({nights} nights)</th>
                    <th className="p-4 border-b border-neutral-200 w-36 text-center">Select Room</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {property.roomTypes.map((room) => {
                    const qty = selectedRooms[room.name] || 0;
                    const isSelected = qty > 0;
                    return (
                      <tr key={room.name} className={`hover:bg-neutral-50 transition-colors ${isSelected ? "bg-emerald-50/40" : ""}`}>
                        {/* Room description */}
                        <td className="p-4">
                          <p className="font-bold text-accent-blue text-sm md:text-base hover:underline cursor-pointer">
                            {room.name}
                          </p>
                          <ul className="text-neutral-500 text-[11px] mt-1 space-y-0.5 list-disc pl-4 font-normal">
                            <li>Air conditioning</li>
                            <li>Flat-screen TV</li>
                            <li>Private attached bathroom</li>
                            <li>Soundproofing</li>
                          </ul>
                        </td>

                        {/* Capacity icons */}
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-0.5" title={`${room.capacity} Guests`}>
                            {Array.from({ length: room.capacity }).map((_, idx) => (
                              <svg key={idx} className="w-5 h-5 text-neutral-600 fill-current" viewBox="0 0 24 24">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                              </svg>
                            ))}
                          </div>
                        </td>

                        {/* Price per night */}
                        <td className="p-4 font-semibold text-neutral-800">
                          US${room.price}
                        </td>

                        {/* Total price for checkout */}
                        <td className="p-4">
                          <p className="font-bold text-primary text-sm md:text-base">
                            US${room.price * nights}
                          </p>
                          <p className="text-[10px] text-neutral-400">Includes taxes & fees</p>
                        </td>

                        {/* Dropdown room selector */}
                        <td className="p-4 text-center">
                          <select
                            value={qty}
                            onChange={(e) => handleRoomQtyChange(room.name, e.target.value)}
                            className="border border-neutral-300 rounded p-2 text-xs font-semibold bg-white text-neutral-800 focus:outline-none focus:ring-1 focus:ring-accent-blue cursor-pointer w-24 mx-auto block"
                          >
                            {[0, 1, 2, 3, 4, 5].map((num) => (
                              <option key={num} value={num}>
                                {num === 0 ? "0 (Select)" : `${num} Room${num > 1 ? "s" : ""}`}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Submit Reservation Action Row */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-neutral-200 rounded-lg p-5 shadow-sm">
              <div className="text-center sm:text-left">
                <p className="text-neutral-500 text-xs">
                  {totalRoomsSelected} room{totalRoomsSelected !== 1 ? "s" : ""} selected for a total of{" "}
                  <span className="font-bold text-neutral-800">{nights} night{nights > 1 ? "s" : ""}</span>
                </p>
                {totalRoomsSelected > 0 && (
                  <p className="text-lg md:text-xl font-extrabold text-primary mt-1">
                    Total: US${calculateTotalPrice()}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={totalRoomsSelected === 0}
                className="w-full sm:w-auto bg-accent-blue hover:bg-accent-hover disabled:bg-neutral-300 text-white font-bold py-3 px-8 rounded transition-all cursor-pointer disabled:pointer-events-none"
              >
                I'll Reserve
              </button>
            </div>
          </form>
        </section>

        {/* REVIEWS SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-neutral-200">
          <h2 className="text-xl font-bold text-neutral-800 mb-6">Guest Reviews & Ratings</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Category breakdown column */}
            <div className="bg-white border border-neutral-200 rounded-lg p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-3.5 mb-2">
                <span className="bg-primary text-white font-bold text-xl w-14 h-14 rounded-lg flex items-center justify-center">
                  {property.rating.toFixed(1)}
                </span>
                <div>
                  <h3 className="font-extrabold text-neutral-800 text-lg leading-tight">
                    {getRatingLabel(property.rating)}
                  </h3>
                  <p className="text-xs text-neutral-400">{property.reviews} total reviews</p>
                </div>
              </div>

              {/* Progress bars sub-scores */}
              <div className="space-y-3 pt-3 border-t border-neutral-100">
                {subscores.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-neutral-700">
                      <span>{item.name}</span>
                      <span>{item.score}</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-blue rounded-full"
                        style={{ width: `${(parseFloat(item.score) / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right reviews list column */}
            <div className="lg:col-span-2 space-y-4">
              {dummyReviews.map((rev, index) => (
                <div key={index} className="bg-white border border-neutral-200 rounded-lg p-5 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-neutral-800 text-sm">{rev.name}</p>
                      <p className="text-[10px] text-neutral-400">{rev.country} · Reviewed in {rev.date}</p>
                    </div>
                    <span className="bg-primary-light text-white font-extrabold text-xs px-2 py-1 rounded">
                      {rev.score.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                    "{rev.text}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <Footer />

      {/* FULL-SCREEN IMAGE LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-between p-4 font-sans">
          {/* Lightbox Header */}
          <div className="flex justify-between items-center text-white h-14">
            <span className="text-sm font-semibold">
              {activeImgIndex + 1} / {property.images.length}
            </span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="text-white hover:text-accent focus:outline-none cursor-pointer"
            >
              <svg className="w-8 h-8 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Lightbox Main Image and Navigation controls */}
          <div className="flex-1 flex items-center justify-between relative max-w-5xl mx-auto w-full h-[65vh]">
            {/* Previous button */}
            <button
              onClick={() => handleLightboxNav("prev")}
              className="bg-white/10 hover:bg-white/20 text-white rounded-full w-12 h-12 flex items-center justify-center border border-white/20 active:scale-95 transition-all cursor-pointer mr-4"
            >
              <svg className="w-6 h-6 fill-none stroke-current stroke-2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Active image content */}
            <div className="flex-1 h-full flex items-center justify-center overflow-hidden rounded-lg">
              <img
                src={property.images[activeImgIndex]}
                alt={`Lightbox property index ${activeImgIndex}`}
                className="max-h-full max-w-full object-contain select-none shadow-2xl transition-opacity duration-300"
              />
            </div>

            {/* Next button */}
            <button
              onClick={() => handleLightboxNav("next")}
              className="bg-white/10 hover:bg-white/20 text-white rounded-full w-12 h-12 flex items-center justify-center border border-white/20 active:scale-95 transition-all cursor-pointer ml-4"
            >
              <svg className="w-6 h-6 fill-none stroke-current stroke-2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Thumbnail list footer */}
          <div className="h-20 flex justify-center items-center gap-1.5 overflow-x-auto py-2">
            {property.images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setActiveImgIndex(i)}
                className={`h-12 w-16 object-cover rounded cursor-pointer transition-all border-2 ${
                  i === activeImgIndex ? "border-accent opacity-100 scale-105" : "border-transparent opacity-50 hover:opacity-75"
                }`}
                alt={`Thumbnail ${i}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* BOOKING CHECKOUT MODAL OVERLAY */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-black/60 font-sans">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-2xl overflow-hidden text-neutral-800 animate-in fade-in duration-200">
            {/* Modal Header */}
            <div className="bg-primary text-white p-5 flex items-center justify-between">
              <h3 className="text-lg font-bold">Complete Your Reservation</h3>
              {!bookingConfirmed && (
                <button
                  onClick={closeBookingModal}
                  className="text-white hover:text-accent focus:outline-none cursor-pointer"
                >
                  <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {bookingConfirmed ? (
                /* Booking Confirmed SUCCESS State */
                <div className="text-center py-6 space-y-4">
                  {/* Animated Checkmark SVG */}
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto scale-110">
                    <svg className="w-10 h-10 stroke-current stroke-3 fill-none animate-bounce" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-emerald-800">Booking Confirmed!</h4>
                  <div className="bg-neutral-50 rounded border border-neutral-100 p-4 max-w-md mx-auto text-xs space-y-2.5 text-neutral-600">
                    <p className="flex justify-between">
                      <span>Confirmation number:</span>
                      <span className="font-bold text-neutral-800">SE-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Property:</span>
                      <span className="font-bold text-neutral-800 line-clamp-1">{property.name}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Check-in:</span>
                      <span className="font-bold text-neutral-800">{checkIn}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Check-out:</span>
                      <span className="font-bold text-neutral-800">{checkOut}</span>
                    </p>
                    <p className="flex justify-between border-t border-neutral-200 pt-2 font-bold text-primary text-sm">
                      <span>Amount Paid:</span>
                      <span>US${calculateTotalPrice()}</span>
                    </p>
                  </div>
                  <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                    A confirmation email has been dispatched to <span className="font-semibold">{guestEmail}</span>. Present this confirmation number at checkout.
                  </p>
                  <button
                    onClick={closeBookingModal}
                    className="bg-accent-blue hover:bg-accent-hover text-white text-sm font-bold py-2.5 px-8 rounded mt-4 transition-colors cursor-pointer"
                  >
                    Done & Close
                  </button>
                </div>
              ) : (
                /* Checkout details form state */
                <form onSubmit={confirmCheckout} className="space-y-4">
                  {/* Reservation recap */}
                  <div className="bg-neutral-50 border border-neutral-200 rounded p-4 text-xs text-neutral-600 space-y-2">
                    <p className="font-bold text-neutral-800 text-sm mb-1">Stay Details Recap:</p>
                    <div className="flex justify-between">
                      <span>Hotel/Stay:</span>
                      <span className="font-semibold text-neutral-800">{property.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stay Dates:</span>
                      <span className="font-semibold text-neutral-800">{checkIn} to {checkOut} ({nights} nights)</span>
                    </div>
                    <div className="flex justify-between border-t border-neutral-200 pt-2 font-bold text-primary text-sm">
                      <span>Total Price:</span>
                      <span>US${calculateTotalPrice()}</span>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. John Doe"
                        className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none focus:ring-1 focus:ring-accent-blue placeholder-neutral-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="e.g. john@example.com"
                        className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none focus:ring-1 focus:ring-accent-blue placeholder-neutral-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">Special Requests (Optional)</label>
                      <textarea
                        rows="3"
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="Any requests like late check-in, dietary preferences, extra beds etc."
                        className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none focus:ring-1 focus:ring-accent-blue placeholder-neutral-400"
                      ></textarea>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200">
                    <button
                      type="button"
                      onClick={closeBookingModal}
                      className="text-neutral-500 hover:text-neutral-700 font-semibold text-sm cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-accent-blue hover:bg-accent-hover text-white font-bold py-2.5 px-6 rounded text-sm transition-colors cursor-pointer"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
