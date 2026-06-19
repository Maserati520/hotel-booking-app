import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import properties from "../data/properties.json";
import { useSearch } from "../context/SearchContext";

export default function Search() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, toggleFavorite } = useSearch();

  // Retrieve parameters from URL
  const destinationParam = searchParams.get("destination") || "";
  const typeParam = searchParams.get("type") || "";
  const checkInParam = searchParams.get("checkIn") || "";
  const checkOutParam = searchParams.get("checkOut") || "";
  const adultsParam = parseInt(searchParams.get("adults") || "2", 10);
  const childrenParam = parseInt(searchParams.get("children") || "0", 10);
  const roomsParam = parseInt(searchParams.get("rooms") || "1", 10);

  // Local state for sidebar search inputs
  const [destInput, setDestInput] = useState(destinationParam);
  const [checkIn, setCheckIn] = useState(checkInParam);
  const [checkOut, setCheckOut] = useState(checkOutParam);
  const [adults, setAdults] = useState(adultsParam);
  const [children, setChildren] = useState(childrenParam);
  const [rooms, setRooms] = useState(roomsParam);

  // Filter States
  const [priceRange, setPriceRange] = useState(500);
  const [selectedTypes, setSelectedTypes] = useState(typeParam ? [typeParam] : []);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  
  // Sort State
  const [sortBy, setSortBy] = useState("popularity");

  // Mobile Filter Drawer
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Synchronize URL filters when params change
  useEffect(() => {
    setDestInput(destinationParam);
    if (typeParam) {
      setSelectedTypes([typeParam]);
    } else {
      setSelectedTypes([]);
    }
  }, [destinationParam, typeParam]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams({
      destination: destInput,
      checkIn,
      checkOut,
      adults: adults.toString(),
      children: children.toString(),
      rooms: rooms.toString(),
    });
  };

  const handleTypeFilterChange = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleRatingFilterChange = (rating) => {
    setSelectedRatings((prev) =>
      prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]
    );
  };

  const handleAmenityFilterChange = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const clearFilters = () => {
    setPriceRange(500);
    setSelectedTypes([]);
    setSelectedRatings([]);
    setSelectedAmenities([]);
  };

  // Filter Logic
  const filteredProperties = properties
    .filter((property) => {
      // 1. Destination check
      if (destinationParam) {
        const query = destinationParam.toLowerCase();
        const matchesName = property.name.toLowerCase().includes(query);
        const matchesLoc = property.location.toLowerCase().includes(query);
        if (!matchesName && !matchesLoc) return false;
      }

      // 2. Price Range
      if (property.pricePerNight > priceRange) return false;

      // 3. Property Type
      if (selectedTypes.length > 0 && !selectedTypes.includes(property.type)) return false;

      // 4. Star / Rating score
      if (selectedRatings.length > 0) {
        const matchesRating = selectedRatings.some((threshold) => {
          if (threshold === 4.8) return property.rating >= 4.8;
          if (threshold === 4.5) return property.rating >= 4.5 && property.rating < 4.8;
          if (threshold === 4.0) return property.rating >= 4.0 && property.rating < 4.5;
          return property.rating < 4.0;
        });
        if (!matchesRating) return false;
      }

      // 5. Amenities
      if (selectedAmenities.length > 0) {
        const hasAllAmenities = selectedAmenities.every((amenity) =>
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      // 6. Guests Capacity Check
      // Filter out properties that don't have rooms that can hold at least adults + children
      const totalGuestsNeeded = adults + children;
      const canAccommodate = property.roomTypes.some(
        (room) => room.capacity >= totalGuestsNeeded
      );
      if (!canAccommodate) return false;

      return true;
    })
    .sort((a, b) => {
      // Sort Logic
      if (sortBy === "price_low") {
        return a.pricePerNight - b.pricePerNight;
      }
      if (sortBy === "price_high") {
        return b.pricePerNight - a.pricePerNight;
      }
      if (sortBy === "rating") {
        return b.rating - a.rating;
      }
      // "popularity" (reviews count)
      return b.reviews - a.reviews;
    });

  const getRatingLabel = (score) => {
    if (score >= 4.8) return "Exceptional";
    if (score >= 4.5) return "Superb";
    if (score >= 4.0) return "Very Good";
    return "Good";
  };

  const amenitiesOptions = [
    "Free WiFi",
    "Pool",
    "Breakfast included",
    "Spa",
    "Gym",
    "Restaurant",
    "Bar",
    "Gorilla Trekking",
    "Lake View",
    "Private Pool",
  ];

  const filterSidebarContent = (
    <div className="space-y-6">
      {/* Search inputs refiner */}
      <form onSubmit={handleSearchSubmit} className="bg-accent text-neutral-800 p-4 rounded-lg shadow-sm space-y-3">
        <h3 className="font-bold text-base text-primary">Search</h3>
        
        <div>
          <label className="block text-xs font-semibold mb-1">Destination</label>
          <input
            type="text"
            value={destInput}
            onChange={(e) => setDestInput(e.target.value)}
            className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none focus:ring-1 focus:ring-accent-blue"
            placeholder="e.g. Kigali"
          />
        </div>
       {/*calendar popup*/}
        <div>
          <label className="block text-xs font-semibold mb-1">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full text-sm bg-white border border-neutral-300 p-2.5 rounded focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <div>
            <label className="block text-[10px] font-semibold mb-1">Adults</label>
            <input
              type="number"
              min="1"
              value={adults}
              onChange={(e) => setAdults(parseInt(e.target.value, 10))}
              className="w-full text-sm bg-white border border-neutral-300 p-2 rounded focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold mb-1">Children</label>
            <input
              type="number"
              min="0"
              value={children}
              onChange={(e) => setChildren(parseInt(e.target.value, 10))}
              className="w-full text-sm bg-white border border-neutral-300 p-2 rounded focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold mb-1">Rooms</label>
            <input
              type="number"
              min="1"
              value={rooms}
              onChange={(e) => setRooms(parseInt(e.target.value, 10))}
              className="w-full text-sm bg-white border border-neutral-300 p-2 rounded focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-accent-blue hover:bg-accent-hover text-white py-2.5 rounded font-bold text-sm transition-colors cursor-pointer"
        >
          Search
        </button>
      </form>

      {/* FILTER CONTROLS */}
      <div className="bg-white rounded-lg border border-neutral-200 p-4 space-y-6">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 className="font-bold text-neutral-800">Filter by:</h3>
          {(selectedTypes.length > 0 || selectedRatings.length > 0 || selectedAmenities.length > 0 || priceRange < 500) && (
            <button
              onClick={clearFilters}
              className="text-xs text-accent-blue hover:underline font-semibold cursor-pointer"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Nightly price slider */}
        <div>
          <h4 className="font-bold text-sm text-neutral-800 mb-2">Your budget (per night)</h4>
          <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
            <span>US$0</span>
            <span className="font-semibold text-primary">Up to US${priceRange}</span>
          </div>
          <input
            type="range"
            min="50"
            max="500"
            step="10"
            value={priceRange}
            onChange={(e) => setPriceRange(parseInt(e.target.value, 10))}
            className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-accent-blue"
          />
        </div>

        {/* Property Type Checkboxes */}
        <div>
          <h4 className="font-bold text-sm text-neutral-800 mb-3">Property type</h4>
          <div className="space-y-2.5">
            {["Hotel", "Apartment", "Resort", "Villa"].map((type) => (
              <label key={type} className="flex items-center text-sm text-neutral-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => handleTypeFilterChange(type)}
                  className="rounded border-neutral-300 text-accent-blue focus:ring-accent-blue w-4 h-4 mr-2.5 cursor-pointer"
                />
                <span>{type}s</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Score Filter */}
        <div>
          <h4 className="font-bold text-sm text-neutral-800 mb-3">Review score</h4>
          <div className="space-y-2.5">
            {[
              { label: "Exceptional: 4.8+", val: 4.8 },
              { label: "Superb: 4.5+", val: 4.5 },
              { label: "Very Good: 4.0+", val: 4.0 },
            ].map((ratingItem) => (
              <label key={ratingItem.val} className="flex items-center text-sm text-neutral-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={selectedRatings.includes(ratingItem.val)}
                  onChange={() => handleRatingFilterChange(ratingItem.val)}
                  className="rounded border-neutral-300 text-accent-blue focus:ring-accent-blue w-4 h-4 mr-2.5 cursor-pointer"
                />
                <span>{ratingItem.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Amenities Checkboxes */}
        <div>
          <h4 className="font-bold text-sm text-neutral-800 mb-3">Amenities</h4>
          <div className="space-y-2.5 max-h-56 overflow-y-auto scrollbar-thin">
            {amenitiesOptions.map((amenity) => (
              <label key={amenity} className="flex items-center text-sm text-neutral-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(amenity)}
                  onChange={() => handleAmenityFilterChange(amenity)}
                  className="rounded border-neutral-300 text-accent-blue focus:ring-accent-blue w-4 h-4 mr-2.5 cursor-pointer"
                />
                <span>{amenity}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans min-h-screen bg-neutral-50 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* MAIN SEARCH WRAPPER */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* LEFT FILTER COLUMN (Desktop only) */}
            <aside className="hidden lg:block lg:w-1/4">
              {filterSidebarContent}
            </aside>

            {/* RIGHT SEARCH RESULTS COLUMN */}
            <main className="w-full lg:w-3/4 flex-1">
              
              {/* Mobile Filter & Sort triggers */}
              <div className="lg:hidden flex items-center gap-2 mb-4">
                <button
                  onClick={() => setMobileDrawerOpen(true)}
                  className="flex-1 bg-white border border-neutral-300 text-neutral-700 py-3 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  <span>Filter & Refine</span>
                </button>
              </div>

              {/* Header Title & Sorting Bar */}
              <div className="bg-white border border-neutral-200 rounded-lg p-4 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-neutral-800">
                    {destinationParam ? `${destinationParam}: ` : "All Destinations: "}
                    <span className="font-normal text-neutral-500 text-base md:text-lg">
                      {filteredProperties.length} properties found
                    </span>
                  </h2>
                  {/* Active filters summary */}
                  {(selectedTypes.length > 0 || selectedAmenities.length > 0 || selectedRatings.length > 0) && (
                    <p className="text-xs text-neutral-400 mt-1 font-medium">
                      Active filters: {selectedTypes.join(", ")} {selectedAmenities.join(", ")}
                    </p>
                  )}
                </div>

                {/* Sort selector */}
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
                    Sort by:
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-xs font-bold border border-neutral-300 rounded p-2 text-neutral-800 bg-white focus:outline-none focus:ring-1 focus:ring-accent-blue"
                  >
                    <option value="popularity">Popularity (Reviews)</option>
                    <option value="price_low">Price (lowest first)</option>
                    <option value="price_high">Price (highest first)</option>
                    <option value="rating">Review Score (highest first)</option>
                  </select>
                </div>
              </div>

              {/* LISTING CARDS */}
              {filteredProperties.length > 0 ? (
                <div className="space-y-4">
                  {filteredProperties.map((property) => {
                    const isFavorite = favorites.includes(property.id);
                    return (
                      <div
                        key={property.id}
                        className="bg-white border border-neutral-200 rounded-lg overflow-hidden p-4 flex flex-col md:flex-row gap-5 hover:shadow-md transition-shadow relative"
                      >
                        {/* Favorite Heart Button */}
                        <button
                          onClick={() => toggleFavorite(property.id)}
                          className="absolute top-6 right-6 bg-white hover:bg-neutral-100 text-red-500 w-8.5 h-8.5 rounded-full shadow flex items-center justify-center text-lg z-10 transition-transform active:scale-95 cursor-pointer"
                        >
                          {isFavorite ? "❤️" : "🤍"}
                        </button>

                        {/* Image Gallery Column */}
                        <div
                          className="w-full md:w-64 h-48 md:h-52 flex-shrink-0 cursor-pointer overflow-hidden rounded relative group"
                          onClick={() => navigate(`/property/${property.id}`)}
                        >
                          <img
                            src={property.images[0] || property.image}
                            alt={property.name}
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                          />
                          <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                            {property.type}
                          </span>
                        </div>

                        {/* Middle Property details column */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              <h3
                                onClick={() => navigate(`/property/${property.id}`)}
                                className="text-lg md:text-xl font-bold text-accent-blue hover:text-accent-hover cursor-pointer line-clamp-1"
                              >
                                {property.name}
                              </h3>
                              {/* Star icon rating */}
                              <div className="flex text-yellow-500 scale-90 ml-1">
                                {Array.from({ length: Math.round(property.rating) }).map((_, i) => (
                                  <span key={i}>★</span>
                                ))}
                              </div>
                            </div>

                            <p className="text-xs text-neutral-500 font-medium flex items-center gap-1 mb-2">
                              📍 <span className="underline">{property.location}</span> · <span className="text-accent-blue font-bold cursor-pointer hover:underline">Show on map</span>
                            </p>

                            <p className="text-xs text-neutral-600 line-clamp-2 md:line-clamp-3 mb-3 font-normal">
                              {property.description}
                            </p>

                            {/* Top Amenities */}
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {property.amenities.slice(0, 3).map((amenity, index) => (
                                <span
                                  key={index}
                                  className="bg-neutral-100 text-neutral-600 text-[10px] font-bold px-2 py-1 rounded"
                                >
                                  {amenity}
                                </span>
                              ))}
                              {property.amenities.length > 3 && (
                                <span className="text-[10px] text-neutral-400 font-semibold flex items-center">
                                  +{property.amenities.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Mobile prices/review details might wrap here, desktop utilizes right column */}
                          <div className="md:hidden border-t border-neutral-100 pt-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="bg-primary text-white text-xs font-bold px-1.5 py-1 rounded leading-none">
                                {property.rating.toFixed(1)}
                              </span>
                              <span className="text-xs font-bold text-neutral-800">
                                {getRatingLabel(property.rating)}
                              </span>
                            </div>
                            <div>
                              <p className="text-[10px] text-neutral-400 text-right">1 night, {adults} adults</p>
                              <p className="text-base font-extrabold text-primary text-right">US${property.pricePerNight}</p>
                            </div>
                          </div>
                        </div>

                        {/* Right column: Prices & Reviews (Desktop only) */}
                        <div className="hidden md:flex flex-col justify-between items-end text-right border-l border-neutral-100 pl-5 w-48 flex-shrink-0">
                          {/* Review badge */}
                          <div className="flex items-center gap-2.5">
                            <div>
                              <p className="text-sm font-extrabold text-neutral-800 leading-tight">
                                {getRatingLabel(property.rating)}
                              </p>
                              <p className="text-[10px] text-neutral-400">{property.reviews} reviews</p>
                            </div>
                            <span className="bg-primary text-white text-sm font-bold w-9 h-9 rounded flex items-center justify-center">
                              {property.rating.toFixed(1)}
                            </span>
                          </div>

                          {/* Price details */}
                          <div className="space-y-1">
                            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded inline-block mb-1">
                              Free cancellation
                            </span>
                            <p className="text-[10px] text-neutral-400">1 night, {adults} adults</p>
                            <p className="text-2xl font-extrabold text-primary">US${property.pricePerNight}</p>
                            <p className="text-[9px] text-neutral-400">Includes taxes and charges</p>
                            
                            <button
                              onClick={() => navigate(`/property/${property.id}`)}
                              className="w-full bg-accent-blue hover:bg-accent-hover text-white text-xs font-bold py-2 px-3 rounded mt-2 transition-colors cursor-pointer flex items-center justify-center gap-1"
                            >
                              <span>See availability</span>
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white border border-neutral-200 rounded-lg p-10 text-center space-y-3 shadow-sm">
                  <svg className="w-12 h-12 text-neutral-300 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-lg font-bold text-neutral-800">No properties found</h3>
                  <p className="text-sm text-neutral-500 max-w-md mx-auto">
                    We couldn't find any stays matching your selected criteria. Try widening your price filter, selecting fewer amenities, or looking for another destination.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="bg-accent-blue hover:bg-accent-hover text-white text-xs font-bold px-4 py-2.5 rounded mt-3 transition-colors cursor-pointer"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>

      {/* MOBILE SLIDE-OVER FILTER DRAWER */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans lg:hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Backdrop overlay */}
            <div
              onClick={() => setMobileDrawerOpen(false)}
              className="absolute inset-0 bg-black/55 transition-opacity"
            ></div>

            {/* Slide-over panel */}
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md">
                <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-2xl">
                  <div className="px-4 py-6 bg-primary text-white flex items-center justify-between">
                    <h2 className="text-lg font-bold" id="slide-over-title">
                      Filters & Search
                    </h2>
                    <button
                      type="button"
                      className="text-white hover:text-accent focus:outline-none cursor-pointer"
                      onClick={() => setMobileDrawerOpen(false)}
                    >
                      <span className="sr-only">Close panel</span>
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="relative flex-1 px-4 py-6">
                    {filterSidebarContent}
                  </div>
                  <div className="border-t border-neutral-100 p-4 bg-neutral-50 flex items-center justify-between">
                    <button
                      onClick={() => {
                        clearFilters();
                        setMobileDrawerOpen(false);
                      }}
                      className="text-sm font-semibold text-neutral-500 hover:text-neutral-700 underline cursor-pointer"
                    >
                      Reset All
                    </button>
                    <button
                      onClick={() => setMobileDrawerOpen(false)}
                      className="bg-accent-blue hover:bg-accent-hover text-white text-sm font-bold py-2.5 px-6 rounded transition-colors cursor-pointer"
                    >
                      Apply Filters
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}