"use client";
import Link from "next/link";
import { useState } from "react";
import { GINGR_PORTAL, LOCATIONS, SERVICES } from "@/lib/data";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#2D5016] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <div>
              <div className="text-white font-bold text-lg leading-tight">Rocky Mountain K9</div>
              <div className="text-[#B87333] text-xs tracking-widest uppercase">Colorado's Premier Pet Care</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Services Dropdown */}
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button className="text-white hover:text-[#B87333] px-3 py-2 text-sm font-medium transition-colors flex items-center gap-1">
                Services <span className="text-xs">▼</span>
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 bg-white rounded-lg shadow-xl w-56 py-2 border border-gray-100">
                  {SERVICES.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#FAF7F2] hover:text-[#2D5016]">
                      <span>{s.icon}</span> {s.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <Link href="/services/boarding" className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#2D5016] hover:bg-[#FAF7F2]">
                      🏆 Boarding Tiers & Pricing
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div className="relative" onMouseEnter={() => setLocationsOpen(true)} onMouseLeave={() => setLocationsOpen(false)}>
              <button className="text-white hover:text-[#B87333] px-3 py-2 text-sm font-medium transition-colors flex items-center gap-1">
                Locations <span className="text-xs">▼</span>
              </button>
              {locationsOpen && (
                <div className="absolute top-full left-0 bg-white rounded-lg shadow-xl w-52 py-2 border border-gray-100">
                  {LOCATIONS.map((loc) => (
                    <Link key={loc.slug} href={`/locations/${loc.slug}`} className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-[#FAF7F2] hover:text-[#2D5016]">
                      <span>{loc.name}</span>
                      <span className="text-xs text-gray-400">CO</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/memberships" className="text-white hover:text-[#B87333] px-3 py-2 text-sm font-medium transition-colors">
              K9 Club
            </Link>
            <Link href="/about" className="text-white hover:text-[#B87333] px-3 py-2 text-sm font-medium transition-colors">
              About
            </Link>
            <Link href="/faq" className="text-white hover:text-[#B87333] px-3 py-2 text-sm font-medium transition-colors">
              FAQ
            </Link>
            <Link href="/contact" className="text-white hover:text-[#B87333] px-3 py-2 text-sm font-medium transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/memberships" className="text-[#B87333] border border-[#B87333] hover:bg-[#B87333] hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition-all">
              Join K9 Club
            </Link>
            <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#B87333] hover:bg-[#9a5f25] text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-md">
              Book Now →
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white p-2" aria-label="Menu">
            <div className="w-6 h-0.5 bg-white mb-1.5 transition-all" style={{ transform: mobileOpen ? "rotate(45deg) translateY(8px)" : "" }} />
            <div className="w-6 h-0.5 bg-white mb-1.5" style={{ opacity: mobileOpen ? 0 : 1 }} />
            <div className="w-6 h-0.5 bg-white" style={{ transform: mobileOpen ? "rotate(-45deg) translateY(-8px)" : "" }} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1e3810] border-t border-[#3a6620] pb-4">
          <div className="px-4 pt-4 space-y-1">
            <p className="text-[#B87333] text-xs uppercase tracking-widest font-semibold px-2 mb-2">Services</p>
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-white hover:text-[#B87333] px-2 py-2 text-sm">
                {s.icon} {s.name}
              </Link>
            ))}
            <div className="border-t border-[#3a6620] mt-2 pt-2">
              <p className="text-[#B87333] text-xs uppercase tracking-widest font-semibold px-2 mb-2">Locations</p>
              {LOCATIONS.map((loc) => (
                <Link key={loc.slug} href={`/locations/${loc.slug}`} onClick={() => setMobileOpen(false)} className="block text-white hover:text-[#B87333] px-2 py-2 text-sm">
                  📍 {loc.name}
                </Link>
              ))}
            </div>
            <div className="border-t border-[#3a6620] mt-2 pt-2 space-y-1">
              <Link href="/memberships" onClick={() => setMobileOpen(false)} className="block text-white hover:text-[#B87333] px-2 py-2 text-sm">K9 Club Membership</Link>
              <Link href="/about" onClick={() => setMobileOpen(false)} className="block text-white hover:text-[#B87333] px-2 py-2 text-sm">About Us</Link>
              <Link href="/faq" onClick={() => setMobileOpen(false)} className="block text-white hover:text-[#B87333] px-2 py-2 text-sm">FAQ</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="block text-white hover:text-[#B87333] px-2 py-2 text-sm">Contact</Link>
            </div>
            <div className="pt-3">
              <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="block bg-[#B87333] text-white text-center py-3 rounded-full font-semibold text-sm">
                Book Now at Client Portal →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
