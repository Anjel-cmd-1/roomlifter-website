import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E0E3E7] bg-[#0E2D5E] text-[#E0E3E7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4">
            <img src="/brand/logo-dark.png" alt="RoomLifter" className="h-12 w-auto object-contain" />
            <p className="text-xs leading-relaxed text-[#E0E3E7]/85">
              Unified hotel management software built for front desk efficiency, housekeeping coordination, food service operations, and direct revenue growth.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#F3B639]">Features</h3>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/features/front-desk-grid" className="hover:text-white">Front Desk &amp; Grid</Link></li>
              <li><Link href="/features/housekeeping" className="hover:text-white">Housekeeping</Link></li>
              <li><Link href="/features/night-audit-reports" className="hover:text-white">Night Audit &amp; Reports</Link></li>
              <li><Link href="/features/multi-property-crs" className="hover:text-white">Multi-Property CRS</Link></li>
              <li><Link href="/features/native-foodpos" className="hover:text-white">Native FoodPOS</Link></li>
              <li><Link href="/features/multi-kitchen-kot" className="hover:text-white">Multi-Kitchen KOT</Link></li>
              <li><Link href="/features/in-room-dining" className="hover:text-white">In-Room Dining</Link></li>
              <li><Link href="/features/recipe-inventory" className="hover:text-white">Recipe &amp; Inventory</Link></li>
              <li><Link href="/features/direct-booking-engine" className="hover:text-white">Direct Booking Engine</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#F3B639]">Industries</h3>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/industries/small-hotels" className="hover:text-white">Small Hotels</Link></li>
              <li><Link href="/industries/resorts" className="hover:text-white">Resorts</Link></li>
              <li><Link href="/industries/boutique-hotels" className="hover:text-white">Boutique Hotels</Link></li>
              <li><Link href="/industries/hotel-chains" className="hover:text-white">Hotel Chains</Link></li>
              <li><Link href="/industries/guesthouses-bnb" className="hover:text-white">Guesthouses &amp; B&amp;B</Link></li>
              <li><Link href="/industries/motels-lodges" className="hover:text-white">Motels &amp; Lodges</Link></li>
              <li><Link href="/industries/vacation-rentals" className="hover:text-white">Vacation Rentals</Link></li>
              <li><Link href="/industries/hostels-dorms" className="hover:text-white">Hostels &amp; Dorms</Link></li>
              <li><Link href="/industries/villas-farmhouses" className="hover:text-white">Villas &amp; Farmhouses</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#F3B639]">Resources</h3>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/about" className="hover:text-white">About RoomLifter</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQs</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/compare" className="hover:text-white">Compare</Link></li>
              <li><Link href="/book-demo" className="hover:text-white">Book Demo</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#F3B639]">Contact &amp; Legal</h3>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#E0E3E7]/75 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} RoomLifter. All rights reserved.</p>
          <p>Hotel Management Software Platform</p>
        </div>
      </div>
    </footer>
  );
}
