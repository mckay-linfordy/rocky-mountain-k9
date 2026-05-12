import type { Metadata } from "next";
import Link from "next/link";
import { GINGR_PORTAL, LOCATIONS } from "@/lib/data";
import Breadcrumbs from "@/app/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Rocky Mountain K9 | 5 Colorado Locations",
  description: "Contact Rocky Mountain K9 at any of our 5 Colorado locations — Denver, Boulder, Fort Collins, Colorado Springs, and Aurora. Phone, email, and online booking available.",
};

export default function ContactPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      </div>

      <section className="bg-[#2D5016] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            We&apos;d love to hear from you. Reach out to your nearest Rocky Mountain K9 location directly, or book online through our client portal anytime.
          </p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-10 bg-[#FAF7F2] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#2D5016] text-white rounded-2xl p-6 text-center hover:bg-[#1e3810] transition-all">
              <div className="text-3xl mb-2">📅</div>
              <div className="font-bold text-lg mb-1">Book Online</div>
              <div className="text-gray-300 text-sm">All bookings via Gingr portal</div>
            </a>
            <a href="tel:3035550101" className="bg-white rounded-2xl p-6 text-center border border-gray-200 hover:border-[#2D5016]/30 hover:shadow-md transition-all">
              <div className="text-3xl mb-2">📞</div>
              <div className="font-bold text-lg text-[#2D5016] mb-1">Call Denver HQ</div>
              <div className="text-[#B87333] text-sm font-semibold">(303) 555-0101</div>
            </a>
            <a href="mailto:hello@rockymountaink9.com" className="bg-white rounded-2xl p-6 text-center border border-gray-200 hover:border-[#2D5016]/30 hover:shadow-md transition-all">
              <div className="text-3xl mb-2">✉️</div>
              <div className="font-bold text-lg text-[#2D5016] mb-1">Email Us</div>
              <div className="text-[#B87333] text-sm">hello@rockymountaink9.com</div>
            </a>
          </div>
        </div>
      </section>

      {/* Location Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-8">All 5 Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <div key={loc.slug} className="bg-[#FAF7F2] rounded-2xl p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-[#2D5016] mb-4">{loc.name}</h3>
                <div className="space-y-3 text-sm mb-5">
                  <div className="flex gap-3">
                    <span className="text-[#B87333] shrink-0">📍</span>
                    <span className="text-gray-700">{loc.address}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#B87333] shrink-0">📞</span>
                    <a href={`tel:${loc.phone.replace(/[^\d]/g, "")}`} className="text-gray-700 hover:text-[#2D5016] font-semibold">{loc.phone}</a>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#B87333] shrink-0">✉️</span>
                    <a href={`mailto:${loc.email}`} className="text-gray-700 hover:text-[#2D5016]">{loc.email}</a>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#B87333] shrink-0">🕐</span>
                    <span className="text-gray-600">{loc.hours}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href={`/locations/${loc.slug}`} className="flex-1 border border-[#2D5016] text-[#2D5016] hover:bg-[#2D5016] hover:text-white text-center py-2 rounded-full text-sm font-semibold transition-all">
                    Location Details
                  </Link>
                  <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#B87333] hover:bg-[#9a5f25] text-white text-center py-2 rounded-full text-sm font-semibold transition-all">
                    Book →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General Info */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-8">General Inquiries</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <p className="text-gray-700 leading-relaxed mb-6">
              For general questions about Rocky Mountain K9, partnership inquiries, press requests, or feedback, reach us at our general inbox. For the fastest response regarding specific bookings or existing reservations, please contact your nearest location directly or log into the client portal.
            </p>
            <div className="space-y-3">
              <div><span className="font-semibold text-[#2D5016]">General Inquiries:</span> <a href="mailto:hello@rockymountaink9.com" className="text-[#B87333] hover:underline">hello@rockymountaink9.com</a></div>
              <div><span className="font-semibold text-[#2D5016]">Press / Media:</span> <a href="mailto:press@rockymountaink9.com" className="text-[#B87333] hover:underline">press@rockymountaink9.com</a></div>
              <div><span className="font-semibold text-[#2D5016]">Careers:</span> <a href="mailto:jobs@rockymountaink9.com" className="text-[#B87333] hover:underline">jobs@rockymountaink9.com</a></div>
              <div><span className="font-semibold text-[#2D5016]">Partnerships:</span> <a href="mailto:partners@rockymountaink9.com" className="text-[#B87333] hover:underline">partners@rockymountaink9.com</a></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
