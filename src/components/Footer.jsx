import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-neutral-50 text-neutral-600 font-sans border-t border-neutral-200 mt-12">
      {/* Link columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-[13px] leading-loose font-normal">
          {/* Support */}
          <div className="flex flex-col">
            <h4 className="font-bold text-neutral-800 mb-2">Support</h4>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Manage your trips</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Contact Customer Service</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Safety Resource Center</a>
          </div>

          {/* Discover */}
          <div className="flex flex-col">
            <h4 className="font-bold text-neutral-800 mb-2">Discover</h4>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Genius loyalty program</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Seasonal and holiday deals</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Travel articles</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Booking.com for Business</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Traveller Review Awards</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Car rental</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Flight finder</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Restaurant reservations</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Booking.com for Travel Agents</a>
          </div>

          {/* Terms and settings */}
          <div className="flex flex-col">
            <h4 className="font-bold text-neutral-800 mb-2">Terms and settings</h4>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Privacy Notice</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Accessibility Statement</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Partner dispute</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Modern Slavery Statement</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Human Rights Statement</a>
          </div>

          {/* Partners */}
          <div className="flex flex-col">
            <h4 className="font-bold text-neutral-800 mb-2">Partners</h4>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Extranet login</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Partner help</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">List your property</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Become an affiliate</a>
          </div>

          {/* About */}
          <div className="flex flex-col">
            <h4 className="font-bold text-neutral-800 mb-2">About</h4>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">About Booking.com</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">How We Work</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Sustainability</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Press center</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Careers</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Investor relations</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Corporate contact</a>
            <a href="#" className="hover:text-primary transition-colors text-xs py-0.5">Content guidelines and reporting</a>
          </div>
        </div>

        {/* Currency & Language row */}
        <div className="flex items-center gap-2 mt-10 pt-4 border-t border-neutral-200">
          <span className="text-base" role="img" aria-label="US Flag">🇺🇸</span>
          <span className="text-xs font-bold text-neutral-700 uppercase tracking-wider">USD</span>
        </div>

        <div className="text-[10px] text-neutral-400 mt-6 text-center">
          <p className="mb-2">
            Booking.com is part of Booking Holdings Inc., the world leader in online travel and related services.
          </p>
          <p>
            Copyright © 1996–2026 Booking.com™. All rights reserved. Developed as a high-fidelity StayEasy Booking.com clone.
          </p>
        </div>
      </div>
    </footer>
  );
}
