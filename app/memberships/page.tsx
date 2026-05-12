import type { Metadata } from "next";
import Link from "next/link";
import { GINGR_PORTAL, K9_CLUB_MEMBERSHIP, SERVICES, BOARDING_TIERS, LOCATIONS } from "@/lib/data";
import Breadcrumbs from "@/app/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "K9 Club Membership | Save 20% on All Dog Care Services | Rocky Mountain K9",
  description: "Join the Rocky Mountain K9 K9 Club membership from $29/month. Save 20% on boarding, daycare, grooming, and all services at all 5 Colorado locations. Priority booking included.",
};

export default function MembershipsPage() {
  const schemaFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "How much does K9 Club membership cost?", "acceptedAnswer": { "@type": "Answer", "text": "K9 Club costs $29/month or $290/year (saving approximately $58 vs. monthly billing)." } },
      { "@type": "Question", "name": "What discount do K9 Club members get?", "acceptedAnswer": { "@type": "Answer", "text": "K9 Club members receive 20% off all services including boarding, daycare, grooming, spa, training, transport, and puppy programs." } },
      { "@type": "Question", "name": "Is K9 Club valid at all 5 locations?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — your K9 Club membership is valid at all five Rocky Mountain K9 locations in Denver, Boulder, Fort Collins, Colorado Springs, and Aurora." } },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "K9 Club Membership" }]} />
      </div>

      {/* Hero */}
      <section className="bg-[#B87333] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <div className="text-white/80 text-sm uppercase tracking-widest font-semibold mb-3">Member Benefits</div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-5">The K9 Club</h1>
              <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-xl">
                Colorado&apos;s smartest dog owners know: the K9 Club pays for itself after just 2 boarding nights. Save 20% on every service, at every location, every time you visit.
              </p>
              <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-[#B87333] font-bold px-10 py-4 rounded-full text-lg hover:bg-[#FAF7F2] transition-all shadow-lg">
                Join K9 Club via Portal →
              </a>
            </div>
            <div className="bg-white text-[#2D5016] rounded-3xl p-8 shadow-2xl min-w-72 text-center">
              <div className="text-6xl font-bold text-[#B87333]">20%</div>
              <div className="text-gray-500 mb-5">off every service</div>
              <div className="border-t border-gray-100 pt-5 mb-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-600">Monthly</span>
                  <span className="text-2xl font-bold">$29<span className="text-sm text-gray-400">/mo</span></span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Annual</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold">$290<span className="text-sm text-gray-400">/yr</span></span>
                    <div className="text-xs text-[#B87333] font-semibold">Save ~$58</div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-400">No contracts · Cancel anytime · Valid at all 5 locations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#2D5016] mb-12 text-center">Everything Included in K9 Club</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {K9_CLUB_MEMBERSHIP.benefits.map((benefit, i) => (
              <div key={i} className="bg-[#FAF7F2] rounded-2xl p-5 border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-[#2D5016] text-white flex items-center justify-center text-sm font-bold mb-3">✓</div>
                <p className="text-gray-700 text-sm leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Savings Comparison */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-8 text-center">K9 Club Savings by Service</h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="grid grid-cols-3 bg-[#2D5016] text-white text-sm font-semibold py-3 px-6">
              <div>Service</div>
              <div className="text-center">Regular Price</div>
              <div className="text-center">K9 Club Price</div>
            </div>
            {SERVICES.map((s, i) => (
              <div key={s.slug} className={`grid grid-cols-3 py-3 px-6 text-sm border-b border-gray-50 ${i % 2 === 0 ? "" : "bg-[#FAF7F2]/50"}`}>
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                  <span>{s.icon}</span> {s.name}
                </div>
                <div className="text-center text-gray-600">from ${s.startingPrice}</div>
                <div className="text-center text-[#B87333] font-semibold">from ${s.k9ClubStartingPrice}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Boarding Tiers with K9 Pricing */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-3 text-center">Boarding Savings at Every Tier</h2>
          <p className="text-gray-500 text-center mb-10">K9 Club members save $11–$29 per boarding night depending on tier.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BOARDING_TIERS.map((tier, i) => (
              <div key={i} className="bg-[#FAF7F2] rounded-2xl p-5 border border-gray-100 text-center">
                <div className="text-3xl mb-2">{tier.icon}</div>
                <h3 className="font-bold text-[#2D5016] text-sm mb-3">{tier.name}</h3>
                <div className="text-gray-400 line-through text-sm">${tier.regularPrice}/night</div>
                <div className="text-2xl font-bold text-[#B87333]">${tier.k9ClubPrice}<span className="text-sm font-normal text-gray-500">/night</span></div>
                <div className="text-xs text-[#2D5016] font-semibold mt-1">Save ${tier.regularPrice - tier.k9ClubPrice}/night</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-16 bg-[#2D5016] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">How to Join K9 Club</h2>
          <p className="text-gray-300 mb-10 text-lg">Takes less than 2 minutes. No contracts. Cancel anytime.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {[
              { step: "1", title: "Create Your Account", body: "Sign up through our Gingr client portal. Takes 2 minutes." },
              { step: "2", title: "Select K9 Club", body: "Choose monthly ($29) or annual ($290) membership." },
              { step: "3", title: "Start Saving", body: "Your 20% discount applies automatically to every service at all 5 locations." },
            ].map((s, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-full bg-[#B87333] text-white font-bold text-lg flex items-center justify-center mb-3 mx-auto">{s.step}</div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-300 text-sm">{s.body}</p>
              </div>
            ))}
          </div>
          <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#B87333] hover:bg-[#9a5f25] text-white font-bold px-10 py-4 rounded-full text-lg transition-all shadow-lg">
            Join K9 Club at Client Portal →
          </a>
          <p className="text-gray-400 text-sm mt-4">Valid at all 5 Colorado locations · No enrollment fee · Cancel anytime</p>
        </div>
      </section>

      {/* Locations */}
      <section className="py-14 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#2D5016] mb-6 text-center">K9 Club Valid at All 5 Locations</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {LOCATIONS.map((loc) => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`} className="bg-white border border-gray-200 hover:border-[#2D5016]/30 rounded-full px-5 py-2 text-sm font-semibold text-[#2D5016] hover:text-[#B87333] transition-all">
                📍 {loc.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
