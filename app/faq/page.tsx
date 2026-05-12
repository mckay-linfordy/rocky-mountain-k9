import type { Metadata } from "next";
import Link from "next/link";
import { GINGR_PORTAL } from "@/lib/data";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import BookingCTA from "@/app/components/BookingCTA";

export const metadata: Metadata = {
  title: "FAQ | Frequently Asked Questions | Rocky Mountain K9",
  description: "Answers to the most common questions about Rocky Mountain K9 — boarding, daycare, grooming, training, K9 Club membership, vaccinations, and booking.",
};

const FAQ_CATEGORIES = [
  {
    category: "General & Booking",
    faqs: [
      { q: "How do I book a service at Rocky Mountain K9?", a: "All bookings are made through our Gingr client portal at rockymtnk9.portal.gingrapp.com/public/login. New clients create an account, add their dog's profile, and book any service at any of our 5 locations." },
      { q: "Do you accept walk-ins?", a: "Boarding and grooming require advance reservations. Daycare accepts same-day reservations when space is available. We recommend booking at least 48 hours in advance, and 2–4 weeks ahead for holiday periods." },
      { q: "What are your hours?", a: "Most locations are open Mon–Fri 7am–7pm and Sat–Sun 8am–6pm. Colorado Springs closes at 5pm on weekends. We are open 365 days per year including all holidays." },
      { q: "Do you have a cancellation policy?", a: "Standard bookings require 24 hours notice for cancellations. Holiday reservations require 72 hours. Late cancellations may incur a fee equal to 50% of the booked service. No-shows are charged in full." },
      { q: "Can I tour the facility before booking?", a: "Yes! We offer facility tours at all locations. Contact your nearest location to schedule. Tours are available Tuesday–Friday 10am–4pm by appointment." },
      { q: "Do you have loyalty discounts?", a: "Yes — our K9 Club membership gives you 20% off all services for $29/month. Over 40% of our clients are K9 Club members because it pays for itself quickly. See our membership page for details." },
    ],
  },
  {
    category: "Vaccinations & Health",
    faqs: [
      { q: "What vaccinations are required for boarding?", a: "Rabies, DHPP (Distemper/Parvovirus), and Bordetella are required for all boarding guests. Records must be on file at least 48 hours before check-in. Your vet can email records to your nearest location." },
      { q: "What vaccinations are required for daycare?", a: "The same as boarding: Rabies, DHPP, and Bordetella. All records must be verified before your dog's first daycare visit." },
      { q: "My puppy isn't fully vaccinated — can they still come?", a: "Yes, for puppy-specific programs. Our Puppy Preschool accepts dogs with their first DHPP set. We use enhanced cleaning protocols and keep partially-vaccinated puppies off high-traffic areas. Fully vaccinated adults require current records regardless of age." },
      { q: "Does my dog need to be on flea/tick prevention?", a: "Yes — we require all dogs to be current on flea and tick prevention. Dogs showing signs of infestation will not be admitted." },
      { q: "What happens if my dog gets sick during boarding?", a: "Our staff monitors all guests for health changes and will contact you immediately if any concerns arise. We have veterinary protocols in place and will transport your dog to an emergency vet if needed (at owner's expense). We keep emergency veterinarian contacts on file for each guest." },
    ],
  },
  {
    category: "Dog Boarding",
    faqs: [
      { q: "What boarding tiers do you offer?", a: "We offer 5 tiers: Standard Suite ($55/night, $44 K9 Club), Deluxe Suite ($75/$60), Premium Villa ($95/$76), Family Suite ($110/$88 for up to 3 dogs), and Presidential Suite ($145/$116). All include private climate-controlled spaces, play sessions, and webcam access." },
      { q: "Can my dogs stay together?", a: "Dogs from the same household can share our Family Suite (up to 3 dogs). For 4+ dogs, we recommend two suites in adjacent placement. Dogs are never mixed with unfamiliar dogs in shared sleeping spaces." },
      { q: "Do you have webcam access?", a: "Yes — all boarding tiers include webcam access through our client portal. Presidential Suite guests additionally receive daily video updates from their dedicated handler." },
      { q: "Can I bring my dog's own food?", a: "Absolutely — we strongly encourage it to avoid dietary disruption. Bring clearly labeled, sealed food portioned by meal. We also offer complimentary premium kibble if needed." },
      { q: "What time is check-in and check-out?", a: "Check-in: 7am–7pm daily (8am–5/6pm weekends). Check-out: before 12pm avoids a day charge. Extended check-out available upon request. No-show reservations held until 3pm before being released." },
      { q: "Are you open on holidays?", a: "Yes — we operate 365 days per year including Thanksgiving, Christmas, New Year's, and all federal holidays. Holiday periods require earlier booking — we recommend 30 days advance minimum." },
    ],
  },
  {
    category: "Dog Daycare",
    faqs: [
      { q: "Does my dog need an evaluation before starting daycare?", a: "Yes — all new daycare dogs complete a free 2-hour temperament evaluation on their first visit. This helps us place them in the right playgroup and ensures a positive, safe experience." },
      { q: "How many dogs are in each playgroup?", a: "We maintain a maximum ratio of 10–12 dogs per handler. Groups are separated by size and energy level. We never exceed our ratio limits, even during peak periods." },
      { q: "What if my dog doesn't like other dogs?", a: "We work with all temperaments. If group play isn't right for your dog, we offer solo enrichment sessions and private yard time as an alternative daycare model at the same rate." },
      { q: "Can I do a half-day?", a: "Yes — half-day daycare is available for pick-up before 1pm at 60% of the full-day rate." },
    ],
  },
  {
    category: "K9 Club Membership",
    faqs: [
      { q: "How much does K9 Club cost?", a: "K9 Club is $29/month or $290/year. The annual plan saves approximately $58 compared to monthly billing. There's no enrollment fee and no contracts." },
      { q: "What's included in K9 Club?", a: "20% off all services (boarding, daycare, grooming, spa, transport), priority booking up to 90 days advance, free monthly bath for dogs up to 60 lbs, exclusive member events, birthday treats, and webcam access at all locations." },
      { q: "Is K9 Club valid at all locations?", a: "Yes — your membership is valid at all five Rocky Mountain K9 locations in Denver, Boulder, Fort Collins, Colorado Springs, and Aurora. One membership covers your whole dog." },
      { q: "How do I sign up for K9 Club?", a: "Sign up through our Gingr client portal. Create an account, select K9 Club membership tier, and your 20% discount will apply automatically to your next booking." },
      { q: "Can I cancel my K9 Club membership?", a: "Yes — cancel anytime with no penalties. If you cancel an annual membership, we prorate the remaining balance. Monthly memberships end at the end of the current billing cycle." },
    ],
  },
  {
    category: "Grooming & Spa",
    faqs: [
      { q: "How long does a grooming appointment take?", a: "Full grooms typically take 2–4 hours depending on breed, coat condition, and services. We'll give you an estimated pick-up window at drop-off." },
      { q: "What products do you use?", a: "Premium professional-grade shampoos and conditioners free from harsh sulfates. Hypoallergenic options available. You're welcome to bring your own products if preferred." },
      { q: "My dog is anxious about grooming — can you help?", a: "Absolutely. We use fear-free techniques and offer extended sessions for anxious dogs. Our groomers are trained in canine behavior and body language — comfort is always prioritized over speed." },
      { q: "Can I add spa services to my grooming appointment?", a: "Yes — all spa add-ons are available during grooming appointments. Simply note your preferences when booking, or let your groomer know at drop-off." },
    ],
  },
];

export default function FAQPage() {
  const allFaqs = FAQ_CATEGORIES.flatMap((cat) =>
    cat.faqs.map((faq) => ({ "@type": "Question", "name": faq.q, "acceptedAnswer": { "@type": "Answer", "text": faq.a } }))
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": allFaqs,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="bg-[#2D5016] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Everything you need to know about booking, services, vaccinations, and membership. Can&apos;t find your answer? Chat with Rocky or call your nearest location.
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 bg-[#FAF7F2] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <a key={cat.category} href={`#${cat.category.toLowerCase().replace(/\s+&\s+/g, "-").replace(/\s+/g, "-")}`} className="bg-white border border-gray-200 hover:border-[#2D5016] hover:text-[#2D5016] text-gray-600 px-4 py-1.5 rounded-full text-sm transition-all">
                {cat.category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {FAQ_CATEGORIES.map((cat) => (
            <div key={cat.category} id={cat.category.toLowerCase().replace(/\s+&\s+/g, "-").replace(/\s+/g, "-")} className="mb-14 scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#2D5016] mb-6 pb-3 border-b-2 border-[#B87333]/30">{cat.category}</h2>
              <div className="space-y-6">
                {cat.faqs.map((faq, i) => (
                  <div key={i} className="border-b border-gray-100 pb-5">
                    <h3 className="text-base font-semibold text-gray-800 mb-2">{faq.q}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-14 bg-[#FAF7F2]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-8">Chat with Rocky (our AI assistant, bottom right), call your nearest location, or book directly through the portal.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#2D5016] hover:bg-[#1e3810] text-white font-semibold px-8 py-3 rounded-full transition-all">
              Book at Client Portal →
            </a>
            <Link href="/contact" className="border-2 border-[#2D5016] text-[#2D5016] hover:bg-[#2D5016] hover:text-white font-semibold px-8 py-3 rounded-full transition-all">
              Contact a Location
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
