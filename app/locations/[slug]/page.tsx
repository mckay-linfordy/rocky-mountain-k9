import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { LOCATIONS, SERVICES, GINGR_PORTAL, K9_CLUB_MEMBERSHIP } from "@/lib/data";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import BookingCTA from "@/app/components/BookingCTA";

export async function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const loc = LOCATIONS.find((l) => l.slug === slug);
  if (!loc) return {};
  return {
    title: `Dog Boarding & Daycare in ${loc.name}, CO | Rocky Mountain K9`,
    description: `Rocky Mountain K9 ${loc.name} — dog boarding, daycare, grooming, training & spa at ${loc.address}. Call ${loc.phone}. K9 Club members save 20%.`,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loc = LOCATIONS.find((l) => l.slug === slug);
  if (!loc) notFound();

  const availableServices = SERVICES.filter((s) => (loc.services as readonly string[]).includes(s.slug));

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `https://rockymountaink9.com/locations/${loc.slug}`,
    "name": loc.fullName,
    "description": loc.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": loc.address.split(",")[0],
      "addressLocality": loc.name,
      "addressRegion": "CO",
      "addressCountry": "US",
    },
    "telephone": loc.phone,
    "email": loc.email,
    "url": `https://rockymountaink9.com/locations/${loc.slug}`,
    "openingHours": loc.hours,
    "priceRange": "$$",
    "image": `https://rockymountaink9.com/images/${loc.slug}-location.jpg`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs crumbs={[
          { label: "Home", href: "/" },
          { label: "Locations" },
          { label: loc.name },
        ]} />
      </div>

      {/* Hero */}
      <section className="bg-[#2D5016] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <div className="flex-1">
              <div className="text-[#B87333] text-sm uppercase tracking-widest font-semibold mb-2">Rocky Mountain K9</div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">{loc.name}, Colorado</h1>
              <p className="text-xl text-gray-300 mb-8 max-w-xl">{loc.description}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#B87333] hover:bg-[#9a5f25] text-white font-bold px-8 py-3 rounded-full transition-all text-center">
                  Book at {loc.name} →
                </a>
                <a href={`tel:${loc.phone.replace(/[^\d]/g, "")}`} className="border border-white hover:bg-white hover:text-[#2D5016] text-white font-semibold px-8 py-3 rounded-full transition-all text-center">
                  Call {loc.phone}
                </a>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-64 border border-white/20">
              <h2 className="font-bold text-lg mb-4">Location Details</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Address</div>
                  <div className="text-white">{loc.address}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Phone</div>
                  <a href={`tel:${loc.phone.replace(/[^\d]/g, "")}`} className="text-[#B87333] hover:text-[#d4894a] font-semibold">{loc.phone}</a>
                </div>
                <div>
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Email</div>
                  <a href={`mailto:${loc.email}`} className="text-[#B87333] hover:text-[#d4894a]">{loc.email}</a>
                </div>
                <div>
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Hours</div>
                  <div className="text-white">{loc.hours}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services at this location */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-8">Services Available in {loc.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {availableServices.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-[#B87333]/30">
                <div className="text-3xl mb-2">{service.icon}</div>
                <h3 className="font-bold text-[#2D5016] group-hover:text-[#B87333] transition-colors mb-1">{service.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{service.shortDescription}</p>
                <div className="text-[#2D5016] font-bold text-sm">
                  From ${service.startingPrice}/day
                  <span className="text-[#B87333] ml-2">· K9 Club: ${service.k9ClubStartingPrice}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-6">Find Us in {loc.name}</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg h-80 bg-[#FAF7F2] flex items-center justify-center border border-gray-200">
            <div className="text-center">
              <div className="text-5xl mb-3">🗺️</div>
              <p className="text-gray-700 font-semibold text-lg">{loc.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-[#2D5016] hover:bg-[#1e3810] text-white font-semibold px-6 py-2.5 rounded-full transition-all"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* K9 Club Local Banner */}
      <section className="py-12 bg-[#B87333] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">K9 Club — Save 20% at {loc.name}</h2>
            <p className="text-white/90">Join for $29/month and save on every visit to this location and all 4 others across Colorado.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/memberships" className="bg-white text-[#B87333] font-bold px-6 py-3 rounded-full hover:bg-[#FAF7F2] transition-all">
              Join K9 Club →
            </Link>
          </div>
        </div>
      </section>

      {/* Other Locations */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-8">Other Rocky Mountain K9 Locations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LOCATIONS.filter((l) => l.slug !== loc.slug).map((other) => (
              <Link key={other.slug} href={`/locations/${other.slug}`} className="group bg-white rounded-xl p-5 border border-gray-100 hover:border-[#2D5016]/30 hover:shadow-md transition-all">
                <h3 className="font-bold text-[#2D5016] group-hover:text-[#B87333] transition-colors mb-1">{other.name}</h3>
                <p className="text-gray-500 text-xs mb-2">{other.address}</p>
                <p className="text-[#B87333] text-sm font-semibold">{other.phone}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA
        title={`Book at Rocky Mountain K9 ${loc.name}`}
        subtitle={`Visit us at ${loc.address}. All services bookable through our Gingr client portal.`}
      />
    </>
  );
}
