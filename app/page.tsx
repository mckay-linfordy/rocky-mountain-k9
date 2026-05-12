import Link from "next/link";
import { GINGR_PORTAL, LOCATIONS, SERVICES, BOARDING_TIERS, K9_CLUB_MEMBERSHIP } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rocky Mountain K9 | Colorado's Premier Dog Boarding, Daycare & Grooming",
  description: "Five Colorado locations offering world-class dog boarding, daycare, grooming, training, and spa. Join the K9 Club for 20% off all services. Book online now.",
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#2D5016] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-[#B87333] to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#B87333]/20 border border-[#B87333]/40 rounded-full px-4 py-2 text-[#d4894a] text-sm font-medium mb-6">
              <span>🐾</span> 5 Colorado Locations · K9 Club Members Save 20%
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Colorado&apos;s Most Trusted<br />
              <span className="text-[#B87333]">Dog Care Destination</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              World-class boarding, daycare, grooming, training, and spa services at five convenient Colorado locations. Your dog deserves the Rocky Mountain K9 experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#B87333] hover:bg-[#9a5f25] text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-xl hover:shadow-2xl text-center">
                Book Now — Client Portal →
              </a>
              <Link href="/memberships" className="border-2 border-white hover:bg-white hover:text-[#2D5016] text-white font-bold px-8 py-4 rounded-full text-lg transition-all text-center">
                Join K9 Club — Save 20%
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-6 mt-10 text-sm text-gray-400">
              <span>⭐ 4.9/5 across 2,400+ reviews</span>
              <span>✓ Fully insured &amp; licensed</span>
              <span>✓ Webcam access</span>
            </div>
          </div>
        </div>
      </section>

      {/* Location Bar */}
      <section className="bg-[#1e3810] text-white py-4 border-b border-[#2D5016]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto">
            <span className="text-[#B87333] text-sm font-semibold whitespace-nowrap shrink-0">📍 Our Locations:</span>
            {LOCATIONS.map((loc, i) => (
              <span key={loc.slug} className="flex items-center gap-3 whitespace-nowrap">
                {i > 0 && <span className="text-gray-600">·</span>}
                <Link href={`/locations/${loc.slug}`} className="text-gray-300 hover:text-white text-sm transition-colors">
                  {loc.name}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D5016] mb-4">Everything Your Dog Needs</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">From overnight stays to luxury spa days, Rocky Mountain K9 has every service your pup deserves.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:border-[#B87333]/30">
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="text-lg font-bold text-[#2D5016] mb-2 group-hover:text-[#B87333] transition-colors">{service.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.shortDescription}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-400">From</div>
                    <div className="text-[#2D5016] font-bold">${service.startingPrice}/day</div>
                    <div className="text-[#B87333] text-xs font-medium">K9 Club: ${service.k9ClubStartingPrice}/day</div>
                  </div>
                  <span className="text-[#2D5016] group-hover:text-[#B87333] transition-colors text-xl">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* K9 Club Banner */}
      <section className="bg-[#B87333] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <div className="text-white/80 text-sm uppercase tracking-widest font-semibold mb-2">Member Exclusive</div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">K9 Club Membership</h2>
              <p className="text-white/90 text-lg max-w-xl">
                Join Colorado&apos;s best dog owners. Save 20% on every service, get priority booking, and unlock exclusive perks at all 5 locations.
              </p>
            </div>
            <div className="text-center lg:text-right shrink-0">
              <div className="text-6xl font-bold">20%</div>
              <div className="text-white/80 mb-2">off everything</div>
              <div className="text-2xl font-bold mb-1">from $29<span className="text-lg font-normal">/mo</span></div>
              <Link href="/memberships" className="inline-block bg-white text-[#B87333] font-bold px-8 py-3 rounded-full hover:bg-[#FAF7F2] transition-all mt-3">
                Join Now →
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-10 border-t border-white/20">
            {K9_CLUB_MEMBERSHIP.benefits.slice(0, 4).map((b, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-white/90">
                <span className="text-white mt-0.5">✓</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Boarding Tiers Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D5016] mb-4">Boarding Suites for Every Budget</h2>
            <p className="text-gray-600 text-lg">Five tiers of overnight accommodations. K9 Club members save 20% on all tiers.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BOARDING_TIERS.map((tier, i) => (
              <div key={i} className={`rounded-2xl p-6 border-2 transition-all ${i === 2 ? "border-[#B87333] bg-[#2D5016] text-white shadow-xl scale-105" : "border-gray-100 bg-[#FAF7F2] hover:border-[#2D5016]/30"}`}>
                <div className="text-3xl mb-2">{tier.icon}</div>
                <h3 className={`font-bold text-sm mb-3 ${i === 2 ? "text-white" : "text-[#2D5016]"}`}>{tier.name}</h3>
                <div className="mb-1">
                  <span className={`text-2xl font-bold ${i === 2 ? "text-white" : "text-[#2D5016]"}`}>${tier.regularPrice}</span>
                  <span className={`text-xs ${i === 2 ? "text-white/70" : "text-gray-400"}`}>/night</span>
                </div>
                <div className={`text-sm font-semibold mb-4 ${i === 2 ? "text-[#d4894a]" : "text-[#B87333]"}`}>
                  K9 Club: ${tier.k9ClubPrice}/night
                </div>
                {i === 2 && <div className="bg-[#B87333] text-white text-xs text-center rounded-full py-1 px-3 mb-3 font-semibold">Most Popular</div>}
                <Link href="/services/boarding" className={`text-xs font-semibold hover:underline ${i === 2 ? "text-[#d4894a]" : "text-[#2D5016]"}`}>
                  See details →
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/services/boarding" className="inline-block bg-[#2D5016] hover:bg-[#1e3810] text-white font-semibold px-8 py-3 rounded-full transition-all">
              View All Boarding Options &amp; Pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D5016] mb-4">5 Colorado Locations</h2>
            <p className="text-gray-600 text-lg">Wherever you are in Colorado, a Rocky Mountain K9 is nearby.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:border-[#2D5016]/30">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-[#2D5016] group-hover:text-[#B87333] transition-colors">{loc.name}</h3>
                    <p className="text-gray-500 text-sm">{loc.address}</p>
                  </div>
                  <span className="text-2xl">📍</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{loc.description.slice(0, 120)}…</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#B87333] text-sm font-semibold">{loc.phone}</span>
                  <span className="text-[#2D5016] group-hover:text-[#B87333] transition-colors">→</span>
                </div>
              </Link>
            ))}
            <div className="bg-[#2D5016] rounded-2xl p-6 flex flex-col justify-center items-center text-center">
              <div className="text-5xl mb-3">🗺️</div>
              <h3 className="text-white font-bold text-xl mb-2">Find Your Nearest Location</h3>
              <p className="text-gray-300 text-sm mb-4">All locations offer the same premium K9 Club experience.</p>
              <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#B87333] hover:bg-[#9a5f25] text-white font-semibold px-6 py-3 rounded-full transition-all">
                Book Now →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { stat: "15,000+", label: "Happy Dogs Served" },
              { stat: "4.9★", label: "Average Rating" },
              { stat: "5", label: "Colorado Locations" },
              { stat: "100%", label: "Insured & Licensed" },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold text-[#2D5016] mb-1">{item.stat}</div>
                <div className="text-gray-500 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#2D5016] text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Your Dog&apos;s Best Stay Starts Here</h2>
          <p className="text-gray-300 text-lg mb-8">All reservations managed securely through our Gingr client portal. New clients always welcome.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#B87333] hover:bg-[#9a5f25] text-white font-bold px-10 py-4 rounded-full text-lg transition-all shadow-lg">
              Book at Client Portal →
            </a>
            <Link href="/memberships" className="border-2 border-white hover:bg-white hover:text-[#2D5016] text-white font-bold px-10 py-4 rounded-full text-lg transition-all">
              Join K9 Club
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
