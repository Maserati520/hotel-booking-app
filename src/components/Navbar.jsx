import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useSearch } from "../context/SearchContext";

const suggestedLanguages = [
  { name: "English (UK)", country: "gb" },
  { name: "Français", country: "fr" },
  { name: "Русский", country: "ru" },
  { name: "한국어", country: "kr" },
  { name: "Deutsch", country: "de" },
];

const allLanguages = [
  { name: "English (US)", country: "us" },
  { name: "English (UK)", country: "gb" },
  { name: "Deutsch", country: "de" },
  { name: "Nederlands", country: "nl" },
  { name: "Français", country: "fr" },
  { name: "Español", country: "es" },
  { name: "Español (AR)", country: "ar" },
  { name: "Español (MX)", country: "mx" },
  { name: "Italiano", country: "it" },
  { name: "Português (PT)", country: "pt" },
  { name: "Português (BR)", country: "br" },
  { name: "Svenska", country: "se" },
  { name: "Dansk", country: "dk" },
  { name: "日本語", country: "jp" },
  { name: "العربية", country: "sa" },
  { name: "简体中文", country: "cn" },
];

function FlagIcon({ country, className = "w-7 h-7" }) {
  const commonProps = {
    className: `${className} rounded-full border border-neutral-200 shadow-sm overflow-hidden flex-shrink-0`,
    viewBox: "0 0 36 36",
    role: "img",
    "aria-label": `${country.toUpperCase()} flag`,
  };

  const horizontal = (colors) => (
    <svg {...commonProps}>
      {colors.map((color, index) => (
        <rect key={color} x="0" y={(36 / colors.length) * index} width="36" height={36 / colors.length} fill={color} />
      ))}
    </svg>
  );

  const vertical = (colors) => (
    <svg {...commonProps}>
      {colors.map((color, index) => (
        <rect key={color} x={(36 / colors.length) * index} y="0" width={36 / colors.length} height="36" fill={color} />
      ))}
    </svg>
  );

  switch (country) {
    case "us":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#fff" />
          {Array.from({ length: 7 }).map((_, index) => (
            <rect key={index} x="0" y={index * 5.2} width="36" height="2.8" fill="#b22234" />
          ))}
          <rect x="0" y="0" width="16" height="15.6" fill="#3c3b6e" />
          {Array.from({ length: 12 }).map((_, index) => (
            <circle key={index} cx={3 + (index % 4) * 3.5} cy={3 + Math.floor(index / 4) * 4} r="0.7" fill="#fff" />
          ))}
        </svg>
      );
    case "gb":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#012169" />
          <path d="M0 0l36 36M36 0L0 36" stroke="#fff" strokeWidth="8" />
          <path d="M0 0l36 36M36 0L0 36" stroke="#c8102e" strokeWidth="4" />
          <path d="M18 0v36M0 18h36" stroke="#fff" strokeWidth="11" />
          <path d="M18 0v36M0 18h36" stroke="#c8102e" strokeWidth="6" />
        </svg>
      );
    case "fr":
      return vertical(["#0055a4", "#fff", "#ef4135"]);
    case "ru":
      return horizontal(["#fff", "#0039a6", "#d52b1e"]);
    case "kr":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#fff" />
          <path d="M18 9a9 9 0 010 18 4.5 4.5 0 000-9 4.5 4.5 0 010-9z" fill="#c60c30" />
          <path d="M18 9a4.5 4.5 0 000 9 4.5 4.5 0 010 9 9 9 0 010-18z" fill="#003478" />
          <path d="M7 8l5 5M9 6l5 5M22 25l5 5M24 23l5 5M25 7l-5 5M27 9l-5 5M12 23l-5 5M14 25l-5 5" stroke="#111" strokeWidth="1.5" />
        </svg>
      );
    case "de":
      return horizontal(["#000", "#dd0000", "#ffce00"]);
    case "nl":
      return horizontal(["#ae1c28", "#fff", "#21468b"]);
    case "es":
      return horizontal(["#aa151b", "#f1bf00", "#aa151b"]);
    case "ar":
      return horizontal(["#75aadb", "#fff", "#75aadb"]);
    case "mx":
      return vertical(["#006847", "#fff", "#ce1126"]);
    case "it":
      return vertical(["#009246", "#fff", "#ce2b37"]);
    case "pt":
      return vertical(["#006600", "#ff0000"]);
    case "br":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#009b3a" />
          <path d="M18 6l13 12-13 12L5 18z" fill="#ffdf00" />
          <circle cx="18" cy="18" r="6.5" fill="#002776" />
        </svg>
      );
    case "se":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#006aa7" />
          <path d="M12 0v36M0 18h36" stroke="#fecc00" strokeWidth="6" />
        </svg>
      );
    case "dk":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#c60c30" />
          <path d="M12 0v36M0 18h36" stroke="#fff" strokeWidth="5" />
        </svg>
      );
    case "jp":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#fff" />
          <circle cx="18" cy="18" r="8" fill="#bc002d" />
        </svg>
      );
    case "sa":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#006c35" />
          <rect x="9" y="23" width="18" height="2" fill="#fff" />
        </svg>
      );
    case "cn":
      return (
        <svg {...commonProps}>
          <rect width="36" height="36" fill="#de2910" />
          <path d="M9 7l1.4 4.2h4.4l-3.6 2.6 1.4 4.2L9 15.4 5.4 18l1.4-4.2-3.6-2.6h4.4z" fill="#ffde00" />
          <circle cx="21" cy="9" r="1.6" fill="#ffde00" />
          <circle cx="25" cy="14" r="1.6" fill="#ffde00" />
          <circle cx="24" cy="21" r="1.6" fill="#ffde00" />
        </svg>
      );
    default:
      return <span className={`${className} rounded-full bg-neutral-200 border border-neutral-300 flex-shrink-0`} />;
  }
}

function LanguageButton({ language, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-12 rounded-md px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
        selected ? "bg-blue-50 text-[#0071c2]" : "hover:bg-neutral-50 text-neutral-800"
      }`}
    >
      <span className="flex items-center gap-3 min-w-0">
        <FlagIcon country={language.country} />
        <span className="text-sm md:text-base font-medium truncate">{language.name}</span>
      </span>
      {selected && (
        <svg className="w-5 h-5 flex-shrink-0 text-[#0071c2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      )}
    </button>
  );
}

export default function Navbar() {
  const { favorites } = useSearch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(allLanguages[0]);

  const chooseLanguage = (language) => {
    setSelectedLanguage(language);
    setLanguageModalOpen(false);
  };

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
          
          <button
            type="button"
            onClick={() => setLanguageModalOpen(true)}
            className="hover:bg-white/10 px-2.5 py-2 rounded transition-colors cursor-pointer flex items-center gap-2"
            title="Language"
            aria-label={`Select language, current language is ${selectedLanguage.name}`}
          >
            <FlagIcon country={selectedLanguage.country} className="w-6 h-6" />
            <span className="hidden xl:inline">{selectedLanguage.name}</span>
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
            <button
              type="button"
              onClick={() => {
                setLanguageModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1 hover:underline cursor-pointer"
            >
              <FlagIcon country={selectedLanguage.country} className="w-5 h-5" />
              <span>{selectedLanguage.name}</span>
              <span>USD</span>
            </button>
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

      {languageModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 text-neutral-800" role="dialog" aria-modal="true" aria-labelledby="language-title">
          <div className="min-h-full flex items-start justify-center p-0 md:p-6">
            <div className="bg-white w-full md:max-w-5xl md:rounded-lg shadow-2xl max-h-screen md:max-h-[88vh] overflow-y-auto">
              <div className="sticky top-0 bg-white px-6 py-5 flex items-center justify-between border-b border-neutral-100">
                <h2 id="language-title" className="text-2xl font-extrabold text-neutral-900">
                  Select your language
                </h2>
                <button
                  type="button"
                  onClick={() => setLanguageModalOpen(false)}
                  className="w-10 h-10 rounded-full hover:bg-neutral-100 flex items-center justify-center cursor-pointer text-neutral-700"
                  aria-label="Close language selector"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="px-6 py-5 space-y-8">
                <section>
                  <h3 className="text-base font-extrabold text-neutral-900 mb-4">Suggested for you</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2">
                    {suggestedLanguages.map((language) => (
                      <LanguageButton
                        key={`suggested-${language.name}`}
                        language={language}
                        selected={selectedLanguage.name === language.name}
                        onClick={() => chooseLanguage(language)}
                      />
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-base font-extrabold text-neutral-900 mb-4">All languages</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2">
                    {allLanguages.map((language) => (
                      <LanguageButton
                        key={language.name}
                        language={language}
                        selected={selectedLanguage.name === language.name}
                        onClick={() => chooseLanguage(language)}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
