import Link from "next/link";
import { GINGR_PORTAL, LOCATIONS, SERVICES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#1e3810] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🐾</span>
              <div>
                <div className="text-white font-bold text-lg">Rocky Mountain K9</div>
                <div className="text-[#B87333] text-xs tracking-widest uppercase">Colorado's Premier Pet Care</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Five Colorado locations delivering world-class boarding, daycare, grooming, and training. Your dog deserves the best.
            </p>
            <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#B87333] hover:bg-[#9a5f25] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all">
              Book Now →
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#B87333] text-sm uppercase tracking-widest font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2">
                    <span>{s.icon}</span> {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-[#B87333] text-sm uppercase tracking-widest font-semibold mb-4">Locations</h4>
            <ul className="space-y-3">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/locations/${loc.slug}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                    <div className="font-medium text-white">{loc.name}</div>
                    <div className="text-xs">{loc.phone}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#B87333] text-sm uppercase tracking-widest font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/memberships" className="text-gray-400 hover:text-white text-sm transition-colors">K9 Club Membership</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-white text-sm transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact Us</Link></li>
              <li><a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors">Client Portal</a></li>
            </ul>

            <div className="mt-6">
              <h4 className="text-[#B87333] text-sm uppercase tracking-widest font-semibold mb-3">K9 Club Savings</h4>
              <Link href="/memberships" className="block bg-[#2D5016] border border-[#B87333] rounded-lg p-3 hover:bg-[#3a6620] transition-colors">
                <div className="text-[#B87333] font-bold text-lg">20% OFF</div>
                <div className="text-gray-300 text-xs">All services with membership</div>
                <div className="text-[#B87333] text-xs mt-1">From $29/mo →</div>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2D5016] mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Rocky Mountain K9. All rights reserved. Colorado, USA.
          </div>
          <div className="text-gray-500 text-sm">
            Built by <a href="https://linfordy.com" target="_blank" rel="noopener noreferrer" className="text-[#B87333] hover:text-[#d4894a] transition-colors">Linfordy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
