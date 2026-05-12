import { GINGR_PORTAL } from "@/lib/data";

interface BookingCTAProps {
  title?: string;
  subtitle?: string;
  className?: string;
  compact?: boolean;
}

export default function BookingCTA({
  title = "Ready to Book?",
  subtitle = "All reservations managed securely through our Gingr client portal.",
  className = "",
  compact = false,
}: BookingCTAProps) {
  if (compact) {
    return (
      <a
        href={GINGR_PORTAL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-block bg-[#B87333] hover:bg-[#9a5f25] text-white font-semibold px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg ${className}`}
      >
        Book Online →
      </a>
    );
  }

  return (
    <section className={`bg-[#2D5016] text-white py-16 px-4 ${className}`}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-3">{title}</h2>
        <p className="text-gray-300 mb-8 text-lg">{subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={GINGR_PORTAL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#B87333] hover:bg-[#9a5f25] text-white font-semibold px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl"
          >
            Book at Client Portal →
          </a>
          <a
            href="tel:3035550101"
            className="border-2 border-white hover:bg-white hover:text-[#2D5016] text-white font-semibold px-8 py-4 rounded-full text-lg transition-all"
          >
            Call Denver: (303) 555-0101
          </a>
        </div>
        <p className="text-gray-400 text-sm mt-6">New clients welcome · No contracts · Cancel anytime</p>
      </div>
    </section>
  );
}
