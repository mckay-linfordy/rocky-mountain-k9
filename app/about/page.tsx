import Link from "next/link";
import type { Metadata } from "next";
import { GINGR_PORTAL, LOCATIONS } from "@/lib/data";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import BookingCTA from "@/app/components/BookingCTA";

export const metadata: Metadata = {
  title: "About Rocky Mountain K9 | Colorado's Premier Dog Care Company",
  description: "Learn about Rocky Mountain K9 — our story, mission, team, and commitment to Colorado's dogs across all 5 locations. Founded on a love of dogs and the Rocky Mountain spirit.",
};

const TEAM_VALUES = [
  {
    icon: "🐾",
    title: "Dogs First, Always",
    body: "Every decision we make starts with one question: is this the best possible outcome for the dog? From facility design to staffing ratios, the dog's wellbeing is the non-negotiable center of everything.",
  },
  {
    icon: "🔬",
    title: "Science-Based Care",
    body: "We train our team on the latest canine behavior science and welfare research. Our veterinary advisory board reviews our protocols annually. We don't do things because 'that's how it's always been done.'",
  },
  {
    icon: "🏔️",
    title: "Colorado Community",
    body: "Rocky Mountain K9 is a Colorado company serving Colorado families. We employ locally, partner with local rescues, and sponsor community events across all five cities we call home.",
  },
  {
    icon: "📋",
    title: "Radical Transparency",
    body: "Webcam access, daily updates, and honest communication about your dog's experience — positive and challenging. We believe you deserve the complete picture of how your dog is doing.",
  },
  {
    icon: "🌱",
    title: "Continuous Improvement",
    body: "We invest heavily in staff training, facility upgrades, and program development. Our team attends national pet care conferences annually. We're always learning.",
  },
  {
    icon: "💙",
    title: "Rescue & Adoption Support",
    body: "Rocky Mountain K9 donates 2% of annual revenue to Colorado rescue organizations and shelters. We host monthly adoption events at our Denver and Boulder facilities.",
  },
];

const CERTIFICATIONS = [
  "Pet Care Services Association (PCSA) Certified",
  "Fear Free Certified Professionals",
  "Certified Professional Dog Trainers (CPDT-KA) on staff",
  "Pet First Aid & CPR Certified (all staff)",
  "International Association of Animal Behavior Consultants (IAABC)",
  "Fully licensed and insured in the State of Colorado",
];

export default function AboutPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
      </div>

      {/* Hero */}
      <section className="bg-[#2D5016] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-[#B87333] text-sm uppercase tracking-widest font-semibold mb-3">Our Story</div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Built by Dog Lovers,<br />for Dog Lovers</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Rocky Mountain K9 started as a single boarding facility in Denver in 2015. Today we&apos;re Colorado&apos;s largest premium dog care company — five locations, 120+ employees, and a simple mission: give every dog the care and love they deserve while their owners are away.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Rocky Mountain K9 was founded by Marcus and Leah Donovan, two former veterinary technicians who were frustrated watching Colorado dogs spend boarding stays in cramped, understaffed facilities. They had a different vision: a dog care experience as premium as the state it was in.
            </p>
            <p>
              The Denver flagship opened in the RiNo neighborhood in 2015 with 12 boarding suites and a mission to do things differently. Within two years, a waitlist and demand from neighboring communities drove the decision to expand. Boulder opened in 2017, Fort Collins in 2018, Colorado Springs and Aurora in 2020.
            </p>
            <p>
              What hasn&apos;t changed is the culture. Every Rocky Mountain K9 location is staffed by people who genuinely love dogs — many of them came to us from veterinary and rescue backgrounds. Our guest-to-handler ratios remain industry-leading. And our founder still visits each location monthly.
            </p>
            <p>
              The K9 Club membership program launched in 2019 as a way to reward our most loyal clients. Today over 40% of our clients are K9 Club members, and member dogs account for some of our longest and most enriched stays. The 20% discount is real, and the community is warm.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { stat: "2015", label: "Founded in Denver" },
              { stat: "120+", label: "Team Members" },
              { stat: "15,000+", label: "Dogs Served" },
              { stat: "4.9★", label: "Avg Rating (2,400+ reviews)" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-3xl sm:text-4xl font-bold text-[#2D5016] mb-2">{item.stat}</div>
                <div className="text-gray-500 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#2D5016] mb-4">What We Stand For</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Our values aren&apos;t wall art — they&apos;re operational guidelines that shape every hire, protocol, and policy decision.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_VALUES.map((v, i) => (
              <div key={i} className="bg-[#FAF7F2] rounded-2xl p-6 border border-gray-100">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="text-lg font-bold text-[#2D5016] mb-2">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-[#2D5016] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Certifications & Credentials</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CERTIFICATIONS.map((c, i) => (
              <div key={i} className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
                <span className="text-[#B87333] mt-0.5 shrink-0">✓</span>
                <span className="text-sm text-gray-200">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-8 text-center">Our 5 Colorado Locations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LOCATIONS.map((loc) => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`} className="group bg-white rounded-xl p-5 border border-gray-100 hover:border-[#2D5016]/30 hover:shadow-md transition-all text-center">
                <div className="text-2xl mb-2">📍</div>
                <h3 className="font-bold text-[#2D5016] group-hover:text-[#B87333] transition-colors mb-1">{loc.name}</h3>
                <p className="text-gray-500 text-xs">{loc.phone}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA title="Ready to Experience the Difference?" subtitle="Join 15,000+ Colorado dogs who've made Rocky Mountain K9 their home away from home." />
    </>
  );
}
